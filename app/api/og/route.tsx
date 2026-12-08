import { ImageResponse } from '@vercel/og';
// App router includes @vercel/og.
// No need to install it.


export async function GET(request: Request) {
  try {

    const {searchParams} = new URL(request.url);


    //?subtitle=<subtitle>
    const hasSubtitle = searchParams.has('subtitle');
    const subtitle = hasSubtitle
      ? searchParams?.get('subtitle')?.slice(0, 100)
      : "Full-stack developer in Canada";

    //?title=<title>
    const hasTitle = searchParams.has('title');
    const title = hasTitle
      ? searchParams.get('title')?.slice(0, 100)
      : "Peter Aiello";
      
      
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

        
        } tw='flex w-full h-full flex-col items-center justify-center'>
              <h1 style={{fontSize: "80px", fontFamily: "sans-serif", fontWeight: "800"}} tw='flex text-white uppercase'>{title ? title : "Peter Aiello"}</h1>
              <h2 style={{fontSize: "30px", fontFamily: "sans-serif", fontWeight: "800"}} tw='flex text-white uppercase'>{subtitle ? subtitle : "Full-stack developer in Canada"}</h2>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      },
    );
  } catch (e: any) {
    console.log(`${e.message}`);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}