const AuroraBackground = () => {
  return (
    <div aria-hidden className='fixed inset-0 -z-10 overflow-hidden bg-aurora-base'>
      <div className='aurora-blob aurora-1' />
      <div className='aurora-blob aurora-2' />
      <div className='aurora-blob aurora-3' />
      <div className='aurora-blob aurora-4' />
      <div className='absolute inset-0 bg-aurora-base/40' />
    </div>
  );
};

export default AuroraBackground;
