import React from 'react';
import { act, render, screen } from '@testing-library/react';
import CursorField, {
  ENABLE_QUERY,
  angleDelta,
  dipoleAngle,
  falloff,
} from '../app/components/CursorField';

const setMatchMedia = (matches: boolean) => {
  (window.matchMedia as jest.Mock).mockImplementation((query: string) => ({
    matches,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
};

const fakeContext = () => ({
  setTransform: jest.fn(),
  clearRect: jest.fn(),
  beginPath: jest.fn(),
  moveTo: jest.fn(),
  lineTo: jest.fn(),
  stroke: jest.fn(),
  arc: jest.fn(),
  fill: jest.fn(),
  lineCap: '',
  lineWidth: 0,
  strokeStyle: '',
  fillStyle: '',
  globalAlpha: 1,
});

describe('CursorField math', () => {
  it('points filings along the dipole axis in front of the magnet', () => {
    // directly "ahead" of a rightward moment the field runs horizontally
    expect(Math.abs(Math.sin(dipoleAngle(100, 0, 1, 0)))).toBeLessThan(1e-6);
    // beside the magnet the field runs antiparallel to the moment
    expect(Math.abs(Math.sin(dipoleAngle(0, 100, 1, 0)))).toBeLessThan(1e-6);
  });

  it('falls off smoothly from 1 at the cursor to 0 at the radius', () => {
    expect(falloff(0, 200)).toBe(1);
    expect(falloff(200, 200)).toBe(0);
    expect(falloff(300, 200)).toBe(0);
    expect(falloff(100, 200)).toBeCloseTo(0.5);
  });

  it('turns lines the short way round (period π)', () => {
    expect(angleDelta(0, Math.PI)).toBeCloseTo(0);
    expect(angleDelta(0.1, Math.PI - 0.1)).toBeCloseTo(-0.2);
    expect(angleDelta(Math.PI - 0.1, 0.1)).toBeCloseTo(0.2);
  });
});

const GutterPanel = () => (
  <div data-field-block>
    <p>panel</p>
  </div>
);

describe('CursorField component', () => {
  let rafCallbacks: FrameRequestCallback[] = [];
  let getContext: jest.SpyInstance;

  beforeEach(() => {
    rafCallbacks = [];
    jest
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((callback) => {
        rafCallbacks.push(callback);
        return rafCallbacks.length;
      });
    jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
    getContext = jest.spyOn(HTMLCanvasElement.prototype, 'getContext');
  });

  afterEach(() => {
    jest.restoreAllMocks();
    setMatchMedia(false);
  });

  const flushFrames = (count = 5) => {
    for (let i = 0; i < count; i++) {
      const pending = rafCallbacks;
      rafCallbacks = [];
      act(() => pending.forEach((callback) => callback(performance.now())));
    }
  };

  it('renders only the static dot grid when the media query fails (touch, reduced motion, narrow)', () => {
    setMatchMedia(false);
    render(<CursorField />);
    const layer = screen.getByTestId('cursor-field');
    expect(layer).toHaveAttribute('aria-hidden');
    expect(layer.querySelector('.field-dots')).toBeInTheDocument();
    expect(layer.querySelector('canvas')).not.toBeInTheDocument();
    expect(window.matchMedia).toHaveBeenCalledWith(ENABLE_QUERY);
  });

  it('survives a missing 2D context (jsdom has no canvas)', () => {
    setMatchMedia(true);
    getContext.mockReturnValue(null);
    expect(() => render(<CursorField />)).not.toThrow();
    expect(
      screen.getByTestId('cursor-field').querySelector('canvas'),
    ).toBeInTheDocument();
  });

  it('draws needles for a mouse over the background and ignores panels and touch', () => {
    setMatchMedia(true);
    const ctx = fakeContext();
    getContext.mockReturnValue(ctx);
    render(
      <main>
        <div data-field-block>
          <p>content</p>
        </div>
      </main>,
    );
    render(<CursorField />);
    flushFrames();
    ctx.stroke.mockClear();

    // over content: nothing to draw
    act(() => {
      screen.getByText('content').dispatchEvent(
        new MouseEvent('pointermove', {
          bubbles: true,
          clientX: 50,
          clientY: 50,
        }),
      );
    });
    flushFrames();
    expect(ctx.stroke).not.toHaveBeenCalled();

    // touch pointer in the gutter: ignored
    const touch = new MouseEvent('pointermove', {
      bubbles: true,
      clientX: 60,
      clientY: 60,
    });
    Object.defineProperty(touch, 'pointerType', { value: 'touch' });
    act(() => {
      document.body.dispatchEvent(touch);
    });
    flushFrames();
    expect(ctx.stroke).not.toHaveBeenCalled();

    // mouse in the gutter: needles and the signal hotspot are drawn
    act(() => {
      document.body.dispatchEvent(
        new MouseEvent('pointermove', {
          bubbles: true,
          clientX: 60,
          clientY: 60,
        }),
      );
    });
    flushFrames();
    expect(ctx.stroke).toHaveBeenCalled();
    expect(ctx.arc).toHaveBeenCalled();
  });

  it('re-checks what is under a still mouse when the page scrolls', () => {
    setMatchMedia(true);
    const ctx = fakeContext();
    getContext.mockReturnValue(ctx);
    render(<GutterPanel />);
    render(<CursorField />);
    act(() => {
      document.body.dispatchEvent(
        new MouseEvent('pointermove', {
          bubbles: true,
          clientX: 60,
          clientY: 60,
        }),
      );
    });
    flushFrames();
    const panel = screen.getByText('panel');
    const elementFromPoint = jest.fn(() => panel);
    Object.defineProperty(document, 'elementFromPoint', {
      configurable: true,
      value: elementFromPoint,
    });
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(elementFromPoint).toHaveBeenCalledWith(60, 60);
    // field relaxes: after enough frames nothing is drawn any more
    flushFrames(200);
    ctx.stroke.mockClear();
    flushFrames(5);
    expect(ctx.stroke).not.toHaveBeenCalled();
  });

  it('stops animating and clears when the tab is hidden', () => {
    setMatchMedia(true);
    const ctx = fakeContext();
    getContext.mockReturnValue(ctx);
    render(<CursorField />);
    act(() => {
      document.body.dispatchEvent(
        new MouseEvent('pointermove', {
          bubbles: true,
          clientX: 60,
          clientY: 60,
        }),
      );
    });
    flushFrames(2);

    Object.defineProperty(document, 'hidden', {
      configurable: true,
      value: true,
    });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
    expect(ctx.clearRect).toHaveBeenCalled();

    // hidden: further pointer moves don't schedule frames
    rafCallbacks = [];
    act(() => {
      document.body.dispatchEvent(
        new MouseEvent('pointermove', {
          bubbles: true,
          clientX: 90,
          clientY: 90,
        }),
      );
    });
    expect(rafCallbacks).toHaveLength(0);
    Object.defineProperty(document, 'hidden', {
      configurable: true,
      value: false,
    });
  });
});
