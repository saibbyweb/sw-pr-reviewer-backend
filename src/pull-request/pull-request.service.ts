import { Injectable } from '@nestjs/common';
import { DbService } from 'src/db/db.service';
import { PullRequestDto } from './pull-request.dto';
import { PullRequest } from '@prisma/client';

@Injectable()
export class PullRequestService {
  constructor(private readonly db: DbService) {}

  async createPullRequest(input: PullRequestDto): Promise<PullRequest> {
    console.log('input', input);
    try {
      return await this.db.pullRequest.create({
        data: input,
      });
    } catch (error) {
      console.error('Error creating pull request', error);
      throw error;
    }
  }

  async getPullRequests(): Promise<PullRequest[]> {
    try {
      return await this.db.pullRequest.findMany();
    } catch (error) {
      console.error('Error getting pull requests', error);
      throw error;
    }
  }
}
