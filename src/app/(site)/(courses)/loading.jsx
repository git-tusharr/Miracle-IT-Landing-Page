export default function CourseLoading() {
  return (
    <div
      style={{
        minHeight: 'calc(100svh - 74px)',
        background: '#f8fafc',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden'
      }}
      aria-busy="true"
      aria-label="Loading course page"
    >
      {/* Slim top loading bar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          zIndex: 99999,
          background: 'rgba(255, 122, 0, 0.16)',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            width: '45%',
            height: '100%',
            background: 'linear-gradient(90deg, #ff7a00 0%, #ffb066 50%, #0284c7 100%)',
            animation: 'courseLoadingBar 1s ease-in-out infinite'
          }}
        />
      </div>

      {/* Header spacer */}
      <div style={{ height: '74px', borderBottom: '1px solid #e2e8f0', background: '#ffffff' }} />

      {/* Hero skeleton matching home/course light viewport layout */}
      <div
        className="container"
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          alignItems: 'center',
          gap: '2.5rem',
          padding: '2rem 1.5rem'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ width: '190px', height: '28px', borderRadius: '999px', background: '#e2e8f0', animation: 'courseSkeletonPulse 1.4s ease-in-out infinite' }} />
          <div style={{ width: '92%', height: '48px', borderRadius: '12px', background: '#e2e8f0', animation: 'courseSkeletonPulse 1.4s ease-in-out infinite' }} />
          <div style={{ width: '68%', height: '42px', borderRadius: '12px', background: 'rgba(255, 122, 0, 0.18)', animation: 'courseSkeletonPulse 1.4s ease-in-out infinite' }} />
          <div style={{ width: '85%', height: '18px', borderRadius: '8px', background: '#e2e8f0', animation: 'courseSkeletonPulse 1.4s ease-in-out infinite' }} />
          <div style={{ width: '72%', height: '18px', borderRadius: '8px', background: '#e2e8f0', animation: 'courseSkeletonPulse 1.4s ease-in-out infinite' }} />
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <div style={{ width: '220px', height: '46px', borderRadius: '12px', background: 'rgba(255, 122, 0, 0.25)' }} />
            <div style={{ width: '165px', height: '46px', borderRadius: '12px', background: '#e2e8f0' }} />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div
            style={{
              width: 'min(320px, 100%)',
              height: '360px',
              borderRadius: '20px',
              background: '#e2e8f0',
              animation: 'courseSkeletonPulse 1.4s ease-in-out infinite'
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes courseLoadingBar {
          0% { transform: translateX(-110%); }
          100% { transform: translateX(330%); }
        }
        @keyframes courseSkeletonPulse {
          0%, 100% { opacity: 0.65; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
