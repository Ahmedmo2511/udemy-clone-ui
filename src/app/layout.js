export const metadata = {
  title: "Udemy Clone",
  description: "Landing page clone",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
