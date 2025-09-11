import SearchbarLayout from "@/components/searchbar-layout";
import styled from "styled-components";
import books from "@/mock/books.json";
import BookItem from "@/components/book-item";

const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;
const H3 = styled.h3`
    margin-bottom: 0px;
`;

export default function Home() {
    return (
        <Container>
            <section>
                <H3>지금 추천하는 도서</H3>
                {books.map((book) => (
                    <BookItem key={`recoommend-${book.id}`} {...book} />
                ))}
            </section>
            <section>
                <H3>등록된 모든 도서</H3>
                {books.map((book) => (
                    <BookItem key={`all-${book.id}`} {...book} />
                ))}
            </section>
        </Container>
    );
}

Home.getLayout = (page: React.ReactNode) => {
    return <SearchbarLayout>{page}</SearchbarLayout>;
};
