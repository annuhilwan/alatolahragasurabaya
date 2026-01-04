import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  image?: string;
}

export function Card({ className = "", image, children, ...props }: CardProps) {
  return (
    <div {...props} className={`bg-white rounded-2xl shadow-sm overflow-hidden ${className}`}>
      {image && (
        <div className="w-full h-40 bg-gray-100">
          <img src={image} alt="card image" className="w-full h-full object-cover" />
        </div>
      )}
      {children}
    </div>
  );
}

export function CardContent({ className = "", children, ...props }: CardProps) {
  return (
    <div {...props} className={`p-6 ${className}`}>
      {children}
    </div>
  );
}
