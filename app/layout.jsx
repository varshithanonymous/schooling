import "./globals.css";

export const metadata = { 
  title: "Schooling",
  description: "Stay informed, inspired, and connected with the latest updates, activities, and achievements of our vibrant school community. Whether you're a parent, student, or teacher, Schooling is here to celebrate the joy of learning and ensure you never miss a moment."
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}