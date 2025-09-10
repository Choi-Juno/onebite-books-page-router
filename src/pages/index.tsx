import SearchbarLayout from "@/components/searchbar-layout";
import styled from "styled-components";

const Title = styled.h1`
    color: green;
`;

export default function Home() {
    return (
        <>
            <Title>인덱스 페이지입니다.</Title>
        </>
    );
}

Home.getLayout = (page: React.ReactNode) => {
    return <SearchbarLayout>{page}</SearchbarLayout>;
};
