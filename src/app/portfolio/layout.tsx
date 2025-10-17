export default function LayoutPortfolio({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <div>
        <div>
            Olá, este é o layout do portfólio!
        </div>
        {children}
      </div>
  );
}
