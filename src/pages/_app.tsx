import "@/styles/globals.css";
import type { AppProps } from "next/app";
import GlobalLayout from "@/components/global-layout";
import { NextPage } from "next";
import { ReactNode } from "react";

type NeextPageWithLayout = NextPage & {
    getLayout?: (page: ReactNode) => ReactNode;
};

export default function App({
    Component,
    pageProps,
}: AppProps & { Component: NeextPageWithLayout }) {
    const getLayout = Component.getLayout || ((page) => page);
    console.log(getLayout);
    return (
        <>
            <GlobalLayout>
                {getLayout(<Component {...pageProps} />)}
            </GlobalLayout>
        </>
    );
}
