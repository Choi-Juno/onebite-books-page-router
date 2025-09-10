import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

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
            <form onSubmit={handleSubmit(onSubmit)}>
                <input
                    placeholder="검색어를 입력하세요..."
                    {...register("search")}
                />
                <button>검색</button>
            </form>
            {children}
        </div>
    );
}
