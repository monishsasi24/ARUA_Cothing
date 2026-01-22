const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src="/logo.png"
        alt="ARUA Logo"
        className="h-12 w-auto object-contain"
      />
    </div>
  );
};

export default Logo;
