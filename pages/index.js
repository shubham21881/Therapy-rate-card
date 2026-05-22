import Head from 'next/head';
import TherapyRateCard from '../components/TherapyRateCard';

export default function Home() {
  return (
    <>
      {/* <Head>
        <title>Pranaa - Therapy Rate Card</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head> */}
      <main className="bg-gray-100 min-h-screen py-5 print:bg-white print:py-0">
        <TherapyRateCard />
      </main>
    </>
  );
}
