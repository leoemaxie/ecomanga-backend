import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UploadedFile,
  ParseIntPipe,
  Query,
  Put,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { Multer } from 'multer';
import { ApiPaginatedResponse, User } from 'src/common/decorators';
import {
  Community,
  Follower,
  Payment,
  PaymentMethod,
  SocialAccount,
  UserBadge,
  User as UserEntity,
} from 'src/entities';
import { ProfileService } from './profile.service';
import { PostService } from 'src/post/post.service';
import { UserService } from 'src/user/user.service';
import { PaymentService } from 'src/payment/payment.service';
import { FileValidator } from 'src/common/utils';
import { FileUpload, NoContent, ApiDataResponse } from 'src/common/decorators';
import {
  AddPaymentMethodDto,
  GetPaymentMethodDto,
  UpdatePaymentMethodDto,
} from 'src/payment/dto';
import { CreateAddressDto, GetAddressDto, GetProfileDto } from './dto';
import { FileUploadResponseDto } from 'src/common/dto';
import { ListPostDto, PostQueryDto } from 'src/post/dto';
import { GetUserDto } from 'src/user/dto';

@Controller('profile')
export class ProfileController {
  constructor(
    private readonly profileService: ProfileService,
    private readonly paymentService: PaymentService,
    private readonly postService: PostService,
    private readonly userService: UserService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get the user profile' })
  @ApiDataResponse(GetProfileDto)
  getProfile(@User() user: UserEntity) {
    return this.profileService.getProfile(user);
  }

  @Patch('picture')
  @FileUpload({
    summary: 'Update a user profile picture',
    description: 'Image (JPEG or PNG, max size: 2MB)',
  })
  @ApiDataResponse(FileUploadResponseDto)
  updatePicture(
    @User() user: UserEntity,
    @UploadedFile(FileValidator(/jpe?g|png/))
    file: Express.Multer.File,
  ) {
    return this.userService.uploadPicture(user, file);
  }

  @Delete('picture')
  @NoContent({
    summary: 'Delete a user profile picture',
    description: 'Picture deleted successfully',
  })
  removePicture(@User() user: UserEntity) {
    return this.userService.removePicture(user);
  }

  @Get('posts')
  @ApiOperation({ summary: 'Get all posts by the user' })
  @ApiPaginatedResponse(ListPostDto)
  getPosts(@Query() query: PostQueryDto, @User('id') userId: number) {
    return this.postService.findAll(query, userId);
  }

  @Get('following')
  @ApiOperation({ summary: 'Get all users followed by the user' })
  @ApiPaginatedResponse(GetUserDto)
  getFollowing(@User() user: UserEntity) {
    return this.profileService.getFollowing(user);
  }

  @Get('followers')
  @ApiOperation({ summary: 'Get all followers of the user' })
  @ApiPaginatedResponse(UserEntity)
  getFollowers(@User() user: UserEntity) {
    return this.profileService.getFollowers(user);
  }

  @Post('follow/:username')
  @ApiOperation({ summary: 'Follow a user' })
  @ApiDataResponse(Follower)
  followUser(@User() user: UserEntity, @Param('username') username: string) {
    return this.profileService.follow(user, username);
  }

  @Delete('unfollow/:username')
  @ApiOperation({ summary: 'Unfollow a user' })
  @NoContent({
    description: 'User unfollowed successfully',
  })
  unfollowUser(@User() user: UserEntity, @Param('username') username: string) {
    return this.profileService.unfollow(user, username);
  }

  @Get('badges')
  @ApiOperation({ summary: 'Get all badges of the user' })
  @ApiPaginatedResponse(UserBadge)
  getBadges(@User() user: UserEntity) {
    return this.profileService.getBadges(user);
  }

  @Post('payment/method')
  @ApiOperation({ summary: 'Add a payment method' })
  @ApiDataResponse(GetPaymentMethodDto)
  addPaymentMethod(@User() user: UserEntity, @Body() dto: AddPaymentMethodDto) {
    return this.paymentService.addPaymentMethod(dto, user);
  }

  @Get('payment/method')
  @ApiOperation({ summary: 'Get all payment methods' })
  @ApiPaginatedResponse(GetPaymentMethodDto)
  getPaymentMethods(@User('id') userId: number) {
    return this.paymentService.getPaymentMethods(userId);
  }

  @Get('payment/method/:id')
  @ApiOperation({ summary: 'Get a payment method' })
  @ApiDataResponse(GetPaymentMethodDto)
  getPaymentMethod(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
  ) {
    return this.paymentService.getPaymentMethod(id, userId);
  }

  @Delete('payment/method/:id')
  @ApiOperation({ summary: 'Remove a payment method' })
  @NoContent({
    description: 'Payment method removed successfully',
  })
  removePaymentMethod(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
  ) {
    return this.paymentService.removePaymentMethod(id, userId);
  }

  @Get('communities')
  @ApiOperation({ summary: 'Get all communities joined by the user' })
  @ApiPaginatedResponse(Community)
  getCommunities(@User() user: UserEntity) {
    return this.profileService.getCommunities(user);
  }

  @Get('challenges')
  @ApiOperation({ summary: 'Get all challenges created by the user' })
  @ApiPaginatedResponse(Community)
  getChallenges(@User() user: UserEntity) {
    return this.profileService.getChallenges(user);
  }

  @Get('social-accounts')
  @ApiOperation({ summary: 'Get all social accounts of the user' })
  @ApiPaginatedResponse(SocialAccount)
  getSocialAccounts(@User() user: UserEntity) {
    return this.profileService.getSocialAccounts(user);
  }

  @Patch('payment/method/:id')
  @ApiOperation({ summary: 'Update a payment method' })
  @ApiDataResponse(PaymentMethod)
  updatePaymentMethod(
    @Param('id', ParseIntPipe) id: number,
    @User('id') userId: number,
    @Body() dto: UpdatePaymentMethodDto,
  ) {
    return this.paymentService.updatePaymentMethod(id, dto, userId);
  }

  @Get('payment/invoices')
  @ApiOperation({ summary: 'Get all invoices' })
  @ApiPaginatedResponse(Payment)
  getInvoices(@User('id') userId: number) {
    return this.paymentService.findAll(userId);
  }

  @Get('address/shipping')
  @ApiOperation({ summary: 'Get the shipping address' })
  @ApiPaginatedResponse(GetAddressDto)
  getShippingAddress(@User() user: UserEntity) {
    return this.profileService.getShippingAddresses(user);
  }

  @Post('address/shipping')
  @ApiOperation({ summary: 'Add a shipping address' })
  @ApiDataResponse(GetAddressDto)
  addShippingAddress(@User() user: UserEntity, @Body() dto: CreateAddressDto) {
    return this.profileService.addShippingAddress(user, dto);
  }

  @Patch('address/shipping/:id')
  @ApiOperation({ summary: 'Update a shipping address' })
  @ApiDataResponse(GetAddressDto)
  updateShippingAddress(
    @User() user: UserEntity,
    @Param('id', ParseIntPipe) addressId: number,
    @Body() dto: CreateAddressDto,
  ) {
    return this.profileService.updateShippingAddress(user, addressId, dto);
  }

  @Delete('address/shipping/:id')
  @ApiOperation({ summary: 'Remove a shipping address' })
  @NoContent({
    description: 'Shipping address removed successfully',
  })
  removeShippingAddress(
    @User() user: UserEntity,
    @Param('id', ParseIntPipe) addressId: number,
  ) {
    return this.profileService.removeShippingAddress(user, addressId);
  }

  @Get('address/billing')
  @ApiOperation({ summary: 'Get the billing address' })
  @ApiDataResponse(GetAddressDto)
  getBillingAddress(@User() user: UserEntity) {
    return this.profileService.getBillingAddress(user);
  }

  @Put('address/billing')
  @ApiOperation({ summary: 'Update the billing address' })
  @ApiDataResponse(GetAddressDto)
  updateBillingAddress(
    @User() user: UserEntity,
    @Body() dto: CreateAddressDto,
  ) {
    return this.profileService.updateBillingAddress(user, dto);
  }

  @Delete('address/billing')
  @ApiOperation({ summary: 'Remove the billing address' })
  @NoContent({
    description: 'Billing address removed successfully',
  })
  removeBillingAddress(@User() user: UserEntity) {
    return this.profileService.removeBillingAddress(user);
  }
}
