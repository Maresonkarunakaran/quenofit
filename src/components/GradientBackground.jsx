// GradientBackground — "Toxic Lime Athletic" Deep Athletic Green & Racing Green Mesh
export function GradientBackground({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        width: '100%',
        height: '100%',
        containerType: 'size',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#0B1F17',
          backgroundImage:
            'radial-gradient(circle at 65% 45%, rgba(7, 20, 15, 1) 0%, rgba(7, 20, 15, 0.7) 25%, rgba(7, 20, 15, 0) 55%), radial-gradient(circle at 26% 74%, rgba(20, 83, 45, 0.95) 0%, rgba(20, 83, 45, 0.45) 35%, rgba(20, 83, 45, 0) 65%), radial-gradient(circle at 80% 18%, rgba(166, 255, 0, 0.16) 0%, rgba(166, 255, 0, 0.05) 28%, rgba(166, 255, 0, 0) 55%), radial-gradient(circle at 50% 20%, rgba(16, 56, 36, 0.85) 0%, rgba(16, 56, 36, 0) 60%)',
        }}
      />
    </div>
  );
}
