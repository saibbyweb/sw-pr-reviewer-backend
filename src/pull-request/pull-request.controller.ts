import { Body, Controller, Get, Post } from '@nestjs/common';
import { PullRequestDto } from './pull-request.dto';
import { PullRequestService } from './pull-request.service';

@Controller('pull-request')
export class PullRequestController {
  constructor(private readonly pullRequestService: PullRequestService) {}

  @Get()
  async getPullRequests() {
    return await this.pullRequestService.getPullRequests();
  }

  @Post()
  async createPullRequest(@Body() input: PullRequestDto) {
    console.log('input', input);
    return await this.pullRequestService.createPullRequest(input);
  }
}
