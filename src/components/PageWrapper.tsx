// PageWrapper.tsx
import type { ReactNode } from "react";
import "./PageWrapper.css";

interface PageWrapperProps {
  children: ReactNode;
}

const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  return (
    <div className="page-wrapper">
      <div className="page-content">{children}</div>
    </div>
  );
};

export default PageWrapper;
