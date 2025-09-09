import styled from "styled-components";

const Title = styled.h1`
    color: green;
`;

export default function Home() {
    return (
        <div>
            <Title>인덱스 페이지입니다.</Title>
        </div>
    );
}
