import SearchbarLayout from "@/components/searchbar-layout";
import { useRouter } from "next/router";
import books from "@/mock/books.json";
import BookItem from "@/components/book-item";

export default function Page() {
    const router = useRouter();
    return (
        <>
            {books.map((book) => (
                <BookItem key={book.id} {...book} />
            ))}
        </>
    );
}
Page.getLayout = (page: React.ReactNode) => {
    return <SearchbarLayout>{page}</SearchbarLayout>;
};
