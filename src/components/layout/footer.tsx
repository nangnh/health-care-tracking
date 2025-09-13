import Link from "next/link";

const MainFooter = () => {
  const items = [
    { name: "会員登録", href: "/member-registration" }, // Member registration
    { name: "運営会社", href: "/operating-company" }, //Operating company
    { name: "利用規約", href: "/terms-of-service" }, // terms of service
    { name: "個人情報の取扱について", href: "/personal-information" }, // Regarding the handling of personal information
    { name: "特定商取引法に基づく表記", href: "/specified-commercial-transaction-act" }, // Description based on the Specified Commercial Transactions Act
    { name: "お問い合わせ", href: "/inquiry" }, // inquiry
  ];

  return (
    <footer className="fixed bottom-0 left-0 w-full bg-dark-500 shadow-box z-50 flex items-center mx-auto px-4 md:px-20 lg:px-40">
      <div className="flex space-x-11 py-14">
        {items.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex flex-row items-center text-white hover:text-light transition-colors duration-300 gap-2 cursor-pointer"
          >
            <span className="text-[11px] font-hiragino">{item.name}</span>
          </Link>
        ))}
      </div>
    </footer>
  );
};

export default MainFooter;