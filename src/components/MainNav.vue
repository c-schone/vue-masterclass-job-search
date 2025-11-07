<template>
	<header class="w-full text-sm">
		<div class="fixed left-0 top-0 h-16 w-full bg-white">
			<div
				class="border-brand-gray-1 mx-auto flex h-full flex-nowrap border-b border-solid px-8"
			>
				<h1 class="flex h-full items-center text-xl">
					<a href="/">{{ company }}</a>
				</h1>
				<nav class="ml-12 h-full">
					<ul class="flex h-full list-none">
						<li
							v-for="menuItem in menuItems"
							:key="menuItem"
							class="ml-9 h-full first:ml-0"
						>
							<a
								href=""
								class="flex h-full items-center py-2.5"
								>{{ menuItem }}</a
							>
						</li>
					</ul>
				</nav>
				<div class="ml-auto flex h-full items-center">
					<profile-image v-if="isLoggedIn" />
					<action-button v-else text="Sign in" @click="handleLogin" />
				</div>
			</div>
			<the-subnav v-if="isLoggedIn" />
		</div>
	</header>
</template>

<script>
import ActionButton from './ActionButton.vue';
import ProfileImage from './ProfileImage.vue';
import TheSubnav from './TheSubnav.vue';

export default {
	name: 'MainNav',
	components: {
		ActionButton,
		ProfileImage,
		TheSubnav,
	},
	data() {
		return {
			company: "Lots o' careers",
			menuItems: [
				'Teams',
				'Locations',
				"Life at Lots o's",
				'How we hire',
				'Students',
				'Jobs',
			],
			isLoggedIn: false,
		};
	},
	methods: {
		handleLogin() {
			this.isLoggedIn = true;
		},
	},
};
</script>
