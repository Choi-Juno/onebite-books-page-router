import { BookData } from "@/types";
import Link from "next/link";
import styled from "styled-components";

const Container = styled(Link)`
    display: flex;
    gap: 15px;
    padding: 20px 10px;
    border-bottom: 1px solid rgb(220, 220, 220);
    color: black;
    text-decoration: none;
`;
const Img = styled.img`
    width: 80px;
`;
const Title = styled.div`
    font-weight: bold;
`;
const SubTitle = styled.div`
    word-break: keep-all;
`;
const Author = styled.div`
    color: gray;
`;

export default function BookItem({
    id,
    title,
    subTitle,
    author,
    publisher,
    description,
    coverImgUrl,
}: BookData) {
    return (
        <Container href={`/book/${id}`}>
            <Img src={coverImgUrl} />
            <div>
                <Title>{title}</Title>
                <SubTitle>{subTitle}</SubTitle>
                <br />
                <Author>
                    {author} | {publisher}
                </Author>
            </div>
        </Container>
    );
}
