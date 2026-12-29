"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, Suspense } from "react";
import { useCookieChoice } from "@/lib/cookieConsent";

const PIXEL_ID = "27600956556193436";

export function trackMetaViewContent(params: {
    content_name: string;
    content_ids?: string[];
    content_type?: string;
    value?: number;
    currency?: string;
}) {
    if (typeof window !== "undefined" && (window as any).fbq) {
        (window as any).fbq("track", "ViewContent", {
            content_name: params.content_name,
            content_ids: params.content_ids || [],
            content_type: params.content_type || "product",
            value: params.value,
            currency: params.currency || "INR",
        });
    }
}

function MetaPixelTracker() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (typeof window !== "undefined" && (window as any).fbq) {
            (window as any).fbq("track", "PageView");
        }
    }, [pathname, searchParams]);

    return null;
}

export default function MetaPixel() {
    const cookies = useCookieChoice();
    if (process.env.NODE_ENV !== "production" || cookies !== "accepted") {
        return null;
    }

    return (
        <>
            <Script
                id="meta-pixel"
                strategy="lazyOnload"
                dangerouslySetInnerHTML={{
                    __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');

            // Without this the pixel reads the name, email and phone typed into our forms and sends them, hashed, to Meta.
            fbq('set', 'autoConfig', false, '${PIXEL_ID}');
            fbq('init', '${PIXEL_ID}');
            fbq('track', 'PageView');
          `,
                }}
            />
            <Suspense fallback={null}>
                <MetaPixelTracker />
            </Suspense>
        </>
    );
}
