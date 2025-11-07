<template>
	<div class="border-brand-gray-1 h-16 w-full border-b border-solid bg-white">
		<div class="flex h-full items-center px-8">
			<div v-if="onJobResultsPage" class="flex items-center">
				<span class="material-symbols-outlined mr-3"> search </span>
				<span
					><span class="text-brand-green-1">1653</span> jobs
					matched</span
				>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: 'The Subnav',
	data() {
		return {
			onJobResultsPage: true,
		};
	},
};
</script>
