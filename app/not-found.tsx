import Link from 'next/link';

export default function NotFound() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-4'>
      <p className='font-mono text-sm text-link'>404</p>
      <h1 className='font-display text-2xl font-semibold text-fg'>
        Page not found
      </h1>
      <Link
        href='/'
        className='text-link underline decoration-1 underline-offset-4 hover:decoration-2'
      >
        Return home
      </Link>
    </div>
  );
}
