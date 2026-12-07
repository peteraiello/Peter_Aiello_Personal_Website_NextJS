import { ImageResponse } from '@vercel/og';
// App router includes @vercel/og.
// No need to install it.
 
export async function GET() {
  return new ImageResponse(
    (
      // Modified based on https://tailwindui.com/components/marketing/sections/cta-sections
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'white',
        }}
      >
        <div style={{
          backgroundImage: "linear-gradient(to bottom, rgb(108, 144, 255), rgb(255, 91, 86))"
        }

      
      } tw='flex w-full h-full'>
          <div tw='flex flex-col w-full h-full items-center justify-center'>
            <h1 style={{fontSize: "60px"}} tw='flex text-white text-2xl uppercase'>Peter Aiello</h1>
            <h2 style={{fontSize: "40px"}} tw="text-white">Full-stack developer</h2>
          </div>
        </div>
       </div>
    ),
    {
      width: 1200,
      height: 630,
    },
  );
}