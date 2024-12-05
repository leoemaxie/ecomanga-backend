import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import { Post } from '../entities/post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(private readonly em: EntityManager) {}
  async create(post: CreatePostDto) {
    await this.em.persistAndFlush(post);
    return post;
  }

  async findAll() : Promise<Post[]> {
    return this.em.find(Post, {});
  }

  async findOne(id: number) : Promise<Post> {
    return this.em.findOne(Post, { id });
  }

  async update(id: number, post: UpdatePostDto) : Promise<Post> {
    const postToUpdate = await this.em.findOne(Post, { id });
    this.em.assign(postToUpdate, post);
    await this.em.persistAndFlush(postToUpdate);
    return postToUpdate;
  }

  async remove(id: number) : Promise<void> {
    const post = await this.em.findOne(Post, { id });
    await this.em.removeAndFlush(post);
  }

  async removeAllUserPosts(userId: string) : Promise<void> {
    const posts = await this.em.find(Post, { userId });
    await this.em.removeAndFlush(posts);
  }

  async findUserPosts(userId: string) : Promise<Post[]> {
    return this.em.find(Post, { userId });
  }
}
