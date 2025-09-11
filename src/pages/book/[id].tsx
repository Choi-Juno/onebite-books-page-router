import { useRouter } from "next/router";
import books from "@/mock/books.json";
import styled from "styled-components";

const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;
const CoverImgContainer = styled.div`
    display: flex;
    justify-content: center;
    padding: 20px;

    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    position: relative;

    &::before {
        position: absolute;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.7);
        content: "";
    }

    img {
        z-index: 1;
        max-height: 350px;
        height: 100%;
    }
`;
const Title = styled.div`
    font-size: large;
    font-weight: bold;
`;
const SubTitle = styled.div`
    color: gray;
`;
const Author = styled.div`
    color: gray;
`;
const Description = styled.div`
    background-color: rgb(245, 245, 245);
    padding: 15px;
    white-space: pre-line;
    line-height: 1.3;
    border-radius: 5px;
`;

export default function Page() {
    const { id, title, subTitle, author, publisher, description, coverImgUrl } =
        books[0];
    return (
        <Container>
            <CoverImgContainer
                style={{ backgroundImage: `url('${coverImgUrl}')` }}
            >
                <img src={coverImgUrl} />
            </CoverImgContainer>
            <Title>{title}</Title>
            <SubTitle>{subTitle}</SubTitle>
            <Author>
                {author} | {publisher}
            </Author>
            <Description>{description}</Description>
        </Container>
    );
}
