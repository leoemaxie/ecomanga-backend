export declare class ListPostDto {
    id: number | bigint;
    title: string;
    slug: string;
    description: string;
    image: string;
    author: {
        username: string;
        firstName: string;
        lastName: string;
        picture: string;
    };
    createdAt: Date;
    updatedAt: Date;
}
