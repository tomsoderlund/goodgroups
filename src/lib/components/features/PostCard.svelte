<script lang="ts">
	import { t } from '$lib/i18n';
	import { timeAgo, initials } from '$lib/utils/format';
	import type { PostWithAuthor, CommentWithAuthor } from '$lib/types/database';

	export let post: PostWithAuthor;
	export let comments: CommentWithAuthor[] = [];
	export let currentUserId: string | null = null;
	export let onReact: ((postId: string, emoji: string) => void) | null = null;
	export let onComment: ((postId: string, content: string, parentId?: string) => void) | null = null;
	export let onPin: ((postId: string, pinned: boolean) => void) | null = null;
	export let isOrganizer = false;

	let showComments = false;
	let commentText = '';
	let replyToId: string | null = null;

	function submitComment() {
		if (!commentText.trim()) return;
		onComment?.(post.id, commentText.trim(), replyToId ?? undefined);
		commentText = '';
		replyToId = null;
	}
</script>

<article class="card {post.is_pinned ? 'border-l-4 border-secondary bg-surface-container-low' : ''} overflow-hidden">
	{#if post.is_pinned}
		<div class="absolute top-4 right-4 flex items-center gap-1 text-secondary font-medium text-label-sm bg-secondary-fixed px-2 py-1 rounded-full">
			<span class="material-symbols-outlined text-[16px]" style="font-variation-settings: 'FILL' 1;">keep</span>
			{$t('groups.pinned')}
		</div>
	{/if}

	<div class="p-md">
		<!-- Author row -->
		<div class="flex items-center gap-3 mb-3">
			<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-heading font-bold text-label-md shrink-0 overflow-hidden">
				{#if post.author?.avatar_url}
					<img src={post.author.avatar_url} alt={post.author.display_name ?? ''} class="w-full h-full object-cover" />
				{:else}
					{initials(post.author?.display_name)}
				{/if}
			</div>
			<div class="flex-1">
				<div class="flex items-baseline gap-2">
					<span class="font-medium text-label-md text-on-surface">
						{post.author?.display_name ?? 'Unknown'}
					</span>
					<span class="text-label-sm text-on-surface-variant">{timeAgo(post.created_at)}</span>
				</div>
			</div>
			{#if isOrganizer || post.author_id === currentUserId}
				<button
					onclick={() => onPin?.(post.id, !post.is_pinned)}
					class="p-1 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors"
					title={post.is_pinned ? 'Unpin' : 'Pin post'}
				>
					<span class="material-symbols-outlined text-[18px]" style="font-variation-settings: 'FILL' {post.is_pinned ? 1 : 0};">keep</span>
				</button>
			{/if}
		</div>

		<!-- Content -->
		<div class="text-body-md text-on-surface mb-4 whitespace-pre-wrap">{post.content}</div>

		<!-- Image -->
		{#if post.post_type === 'image' && post.image_url}
			<img src={post.image_url} alt="" class="w-full h-auto max-h-96 object-cover rounded-xl mb-4" />
		{/if}

		<!-- Link preview -->
		{#if post.post_type === 'link' && post.link_url}
			<a href={post.link_url} target="_blank" rel="noopener noreferrer" class="block border border-outline-variant rounded-xl overflow-hidden mb-4 hover:bg-surface-container transition-colors">
				{#if post.link_image_url}
					<img src={post.link_image_url} alt={post.link_title ?? ''} class="w-full h-40 object-cover" />
				{/if}
				<div class="p-sm">
					{#if post.link_title}<p class="font-medium text-label-md text-on-surface">{post.link_title}</p>{/if}
					{#if post.link_description}<p class="text-label-sm text-on-surface-variant line-clamp-2">{post.link_description}</p>{/if}
					<p class="text-label-sm text-outline mt-1 truncate">{post.link_url}</p>
				</div>
			</a>
		{/if}

		<!-- Reactions & comment toggle -->
		<div class="flex items-center justify-between border-t border-outline-variant/30 pt-3">
			<div class="flex gap-3">
				<button
					onclick={() => onReact?.(post.id, '👍')}
					class="flex items-center gap-1 text-on-surface-variant hover:text-primary transition-colors font-medium text-label-md"
				>
					<span class="material-symbols-outlined text-[18px]">thumb_up</span>
					{post.reaction_count ?? 0}
				</button>
				<button
					onclick={() => showComments = !showComments}
					class="flex items-center gap-1 text-on-surface-variant hover:text-primary transition-colors font-medium text-label-md"
				>
					<span class="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
					{post.comment_count ?? 0}
				</button>
			</div>
			{#if (post.reaction_count ?? 0) > 0}
				<div class="flex gap-1 text-xl">👍{#if (post.reaction_count ?? 0) > 1}❤️{/if}</div>
			{/if}
		</div>
	</div>

	<!-- Comments section -->
	{#if showComments}
		<div class="border-t border-outline-variant/30 bg-surface-container-low px-md pb-md">
			<!-- Existing comments -->
			{#if comments.length > 0}
				<div class="pl-4 border-l-2 border-surface-container-highest space-y-4 pt-md">
					{#each comments as comment}
						<div class="flex gap-3">
							<div class="w-8 h-8 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center font-heading font-bold text-label-sm shrink-0">
								{initials(comment.author?.display_name)}
							</div>
							<div class="flex-1">
								<div class="bg-surface-container rounded-2xl px-3 py-2 inline-block max-w-full">
									<p class="font-bold text-label-md text-on-surface">{comment.author?.display_name ?? 'Unknown'}</p>
									<p class="text-body-md text-on-surface">{comment.content}</p>
								</div>
								<div class="flex items-center gap-3 mt-1 ml-2 text-label-sm text-on-surface-variant">
									<span>{timeAgo(comment.created_at)}</span>
									{#if currentUserId}
										<button onclick={() => replyToId = comment.id} class="hover:text-primary font-bold">{$t('groups.reply')}</button>
									{/if}
								</div>
								<!-- Replies -->
								{#if comment.replies && comment.replies.length > 0}
									<div class="mt-3 ml-4 space-y-3">
										{#each comment.replies as reply}
											<div class="flex gap-3">
												<div class="w-6 h-6 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center font-heading font-bold text-[10px] shrink-0">
													{initials(reply.author?.display_name)}
												</div>
												<div class="flex-1">
													<div class="bg-surface-container rounded-2xl px-3 py-2 inline-block">
														<p class="font-bold text-label-sm text-on-surface">{reply.author?.display_name ?? 'Unknown'}</p>
														<p class="text-body-md text-sm text-on-surface">{reply.content}</p>
													</div>
												</div>
											</div>
										{/each}
									</div>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			{/if}

			<!-- Comment input -->
			{#if currentUserId}
				<div class="flex gap-sm mt-md">
					<div class="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-heading font-bold text-label-sm shrink-0">
						?
					</div>
					<div class="flex-1 flex gap-2">
						<input
							type="text"
							bind:value={commentText}
							onkeydown={(e) => e.key === 'Enter' && submitComment()}
							placeholder={replyToId ? 'Write a reply...' : 'Write a comment...'}
							class="input-field py-2 flex-1 rounded-full"
						/>
						<button onclick={submitComment} class="btn-primary py-2 px-sm rounded-full">
							<span class="material-symbols-outlined text-[18px]">send</span>
						</button>
					</div>
				</div>
			{/if}
		</div>
	{/if}
</article>
