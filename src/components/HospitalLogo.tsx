import React from 'react';

interface HospitalLogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

/**
 * Logo resmi RS Hermina Tangkubanprahu dari lampiran pengguna.
 */
export const HospitalLogo: React.FC<HospitalLogoProps> = ({
  size = 44,
  className = '',
}) => {
  return (
    <div className={`inline-flex flex-col items-center justify-center shrink-0 ${className}`}>
      <img
        src="/assets/aistudio/Logo_Hermina_f6f2c40a.png"
        alt="Logo RS Hermina Tangkubanprahu"
        style={{ width: size, height: 'auto', maxHeight: size * 1.2 }}
        className="object-contain"
      />
    </div>
  );
};
