@props([
    'icon' => 'star',
    'title' => '',
    'description' => '',
    'variant' => 'light',
])

@php($bgClass = $variant === 'light' ? 'bg-orange-500' : 'bg-slate-900')
@php($iconColor = $variant === 'light' ? 'text-white' : 'text-orange-500')

<div class="flex gap-4 items-start">
    <div class="{{ $bgClass }} p-3 rounded-xl shadow-md shrink-0">
        <i data-lucide="{{ $icon }}" class="{{ $iconColor }} w-6 h-6"></i>
    </div>
    <div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">{{ $title }}</h3>
        <p class="text-gray-600 leading-relaxed">{{ $description }}</p>
    </div>
</div>
