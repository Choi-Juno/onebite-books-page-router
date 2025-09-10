import SearchbarLayout from "@/components/searchbar-layout";
import { useRouter } from "next/router";

export default function Page() {
    const router = useRouter();
    return (
        <>
            <h1>검색: {router.query.q}</h1>
        </>
    );
}
Page.getLayout = (page: React.ReactNode) => {
    return <SearchbarLayout>{page}</SearchbarLayout>;
};
