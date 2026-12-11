import '../globals.css';

export const metadata = {
  title: 'Joupan Gas | Industrial Combustion & Thermal Engineering',
  description: 'Industrial burners, boiler burners and thermal engineering equipment.',
};

export default function RootRedirectLayout({ children }) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}
