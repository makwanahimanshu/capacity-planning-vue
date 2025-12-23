<template>
    <div class="card p-4 shadow rounded">
        <h4 class="font-bold">{{ title }}</h4>
        <p class="text-lg">{{ value }}</p>
    </div>
</template>

<script setup>
    import { defineProps } from 'vue';

    defineProps({
        title: String,
        value: [String, Number],
    });
</script>
