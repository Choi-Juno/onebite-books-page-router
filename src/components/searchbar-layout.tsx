import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import styled from "styled-components";

const Form = styled.form`
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
`;
const Input = styled.input`
    flex: 1;
    padding: 15px;
    border-radius: 5px;
    border: 1px solid rgb(220, 220, 220);
`;
const Button = styled.button`
    width: 80px;
    border-radius: 5px;
    border: none;
    background-color: rgb(37, 147, 255);
    color: white;
    cursor: pointer;
`;

type SearchFormData = {
    search: string;
};

export default function SearchbarLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { register, handleSubmit } = useForm<SearchFormData>();
    const router = useRouter();

    const onSubmit = (data: SearchFormData) => {
        router.push(`/search?q=${data.search}`);
    };

    useEffect(() => {});
    return (
        <div>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Input
                    placeholder="검색어를 입력하세요..."
                    {...register("search")}
                />
                <Button>검색</Button>
            </Form>
            {children}
        </div>
    );
}
