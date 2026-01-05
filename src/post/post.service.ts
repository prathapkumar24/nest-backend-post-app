import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreatePostDto, user: any) {
    return this.prisma.post.create({
      data: {
        title: dto.title,
        content: dto.content,
        imageUrl: dto.imageUrl,
        userId: user.id,
        userName: user.username,
      },
    });
  }

  findAll() {
    return this.prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: number) {
    return this.prisma.post.findUnique({
      where: { id },
    });
  }

  async update(id: number, dto: UpdatePostDto) {
    await this.ensureExists(id);

    return this.prisma.post.update({
      where: { id },
      data: dto,
    });
  }

  async delete(id: number) {
    await this.ensureExists(id);

    return this.prisma.post.delete({
      where: { id },
    });
  }

  private async ensureExists(id: number) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Post not found');
  }
}
