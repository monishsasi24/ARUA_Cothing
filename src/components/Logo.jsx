const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="/logo1.png"
        alt="ARUA Logo"
        className="h-6 w-6 xs:h-7 xs:w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-12 lg:w-12 object-contain flex-shrink-0"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', minWidth: '24px', minHeight: '24px' }}
      />
    </div>
  );
};

export default Logo;
