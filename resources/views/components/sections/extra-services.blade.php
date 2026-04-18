@php($items = [
    ['title' => 'extra.s1.title', 'desc' => 'extra.s1.desc'],
    ['title' => 'extra.s2.title', 'desc' => 'extra.s2.desc'],
    ['title' => 'extra.s3.title', 'desc' => 'extra.s3.desc'],
])

<section class="py-16 bg-white border-t border-gray-100">
    <div class="container mx-auto px-4">
        <div class="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 md:p-12 text-center max-w-5xl mx-auto">
            <h2 class="text-3xl font-bold text-slate-900 mb-4">{{ __('extra.title') }}</h2>
            <p class="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">{{ __('extra.desc') }}</p>

            <div class="grid md:grid-cols-3 gap-6 text-start">
                @foreach($items as $item)
                    <div class="bg-white p-4 rounded-xl shadow-sm">
                        <h4 class="font-bold text-slate-800 mb-2">{{ __($item['title']) }}</h4>
                        <p class="text-sm text-gray-500">{{ __($item['desc']) }}</p>
                    </div>
                @endforeach
            </div>

            <div class="mt-8">
                <span class="font-bold text-orange-600 text-lg">{{ __('extra.cta') }}</span>
            </div>
        </div>
    </div>
</section>
