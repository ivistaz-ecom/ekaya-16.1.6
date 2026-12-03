import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

function FloatButton({ href, label, className, children, external }) {
  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`ekaya-float-btn group relative flex h-12 w-12 items-center justify-center ${className}`}
    >
      <span className="ekaya-float-face flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105">
        {children}
      </span>
    </a>
  );
}

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-3">
      <FloatButton
        href="tel:+918217479108"
        label="Call +91 82174 79108"
        className="ekaya-float-call"
      >
        <FaPhoneAlt size={18} aria-hidden="true" />
      </FloatButton>
      <FloatButton
        href="https://wa.me/918217479108"
        label="WhatsApp us"
        className="ekaya-float-whatsapp"
        external
      >
        <FaWhatsapp size={22} aria-hidden="true" />
      </FloatButton>
    </div>
  );
}
