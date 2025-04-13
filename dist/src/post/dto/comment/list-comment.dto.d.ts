import { ReactionType } from 'src/common/constants';
export declare class ListCommentDto {
    targetId: string;
    parentId: string;
    reactionType: ReactionType;
    user: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
}
