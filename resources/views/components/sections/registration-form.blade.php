@php($activities = ['tech', 'trade', 'contracting', 'consulting', 'logistics', 'other'])
@php($serviceTypes = ['est', 'pr', 'hr', 'other'])
@php($success = session('registration_success'))

<section id="register" class="py-20 @if($success) bg-slate-100 @else bg-gradient-to-br from-slate-900 to-slate-800 text-white @endif relative">
    <div class="container mx-auto px-4 max-w-4xl relative z-10">

        @if($success)
            <div class="bg-white rounded-3xl p-12 shadow-xl text-center">
                <div class="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i data-lucide="check-circle" class="w-12 h-12"></i>
                </div>
                <h3 class="text-3xl font-bold text-slate-900 mb-4">{{ __('form.success.title') }}</h3>
                <p class="text-gray-600 text-lg">{{ __('form.success.desc') }}</p>
            </div>
        @else
            <div class="text-center mb-10">
                <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ __('form.title') }}</h2>
                <p class="text-gray-300 max-w-2xl mx-auto">{{ __('form.desc') }}</p>
            </div>

            <form method="POST" action="{{ route('register.store') }}"
                  x-data="{ hasForeignCompany: null }"
                  class="bg-white text-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl space-y-8">
                @csrf

                {{-- Section 1: Basic Info --}}
                <div>
                    <h3 class="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{{ __('form.sec1') }}</h3>
                    <div class="grid md:grid-cols-2 gap-6">
                        @foreach([
                            ['name', 'name', 'text', null, true],
                            ['mobile', 'mobile', 'tel', '+966...', true],
                            ['email', 'email', 'email', null, true],
                            ['country', 'country', 'text', null, true],
                        ] as [$field, $label, $type, $ph, $req])
                            <div>
                                <label class="block text-sm font-semibold mb-2">{{ __('form.'.$label) }} @if($req) * @endif</label>
                                <input type="{{ $type }}" name="{{ $field }}" value="{{ old($field) }}"
                                       @if($ph) placeholder="{{ $ph }}" @endif
                                       @if($req) required @endif
                                       class="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition">
                                @error($field) <p class="text-red-500 text-xs mt-1">{{ $message }}</p> @enderror
                            </div>
                        @endforeach
                    </div>
                </div>

                {{-- Section 2: Company Info --}}
                <div>
                    <h3 class="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{{ __('form.sec2') }}</h3>
                    <div class="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label class="block text-sm font-semibold mb-2">{{ __('form.companyName') }}</label>
                            <input type="text" name="company_name" value="{{ old('company_name') }}"
                                   class="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold mb-2">{{ __('form.activity') }}</label>
                            <select name="activity"
                                    class="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition">
                                <option value="">{{ __('form.selectActivity') }}</option>
                                @foreach($activities as $a)
                                    <option value="{{ $a }}" @selected(old('activity') === $a)>{{ __('form.act.'.$a) }}</option>
                                @endforeach
                            </select>
                        </div>
                    </div>
                    <div>
                        <label class="block text-sm font-semibold mb-3">{{ __('form.serviceType') }}</label>
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                            @foreach($serviceTypes as $s)
                                <label class="flex items-center gap-2 p-3 border rounded-lg cursor-pointer hover:bg-orange-50 hover:border-orange-300 transition">
                                    <input type="checkbox" name="services[]" value="{{ $s }}"
                                           @checked(in_array($s, old('services', [])))
                                           class="w-4 h-4 text-orange-600 accent-orange-500">
                                    <span class="text-sm">{{ __('form.srv.'.$s) }}</span>
                                </label>
                            @endforeach
                        </div>
                    </div>
                </div>

                {{-- Section 3: Foreign Company --}}
                <div>
                    <h3 class="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{{ __('form.sec3') }}</h3>
                    <div class="mb-4">
                        <p class="font-semibold mb-3">{{ __('form.q.hasCompany') }}</p>
                        <div class="flex gap-6">
                            <label class="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="has_foreign_company" value="yes"
                                       x-model="hasForeignCompany" class="w-5 h-5 accent-orange-500">
                                <span>{{ __('form.yes') }}</span>
                            </label>
                            <label class="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="has_foreign_company" value="no"
                                       x-model="hasForeignCompany" class="w-5 h-5 accent-orange-500">
                                <span>{{ __('form.no') }}</span>
                            </label>
                        </div>
                    </div>

                    <div x-show="hasForeignCompany === 'yes'" x-cloak
                         class="bg-orange-50 p-6 rounded-xl border border-orange-100 animate-fadeIn space-y-4">
                        <div class="grid md:grid-cols-2 gap-6">
                            <div>
                                <label class="block text-sm font-semibold mb-2">{{ __('form.hqCountry') }}</label>
                                <input type="text" name="hq_country" value="{{ old('hq_country') }}"
                                       class="w-full bg-white border border-gray-300 rounded-lg p-3">
                            </div>
                            <div>
                                <label class="block text-sm font-semibold mb-2">{{ __('form.legalEntity') }}</label>
                                <input type="text" name="legal_entity" value="{{ old('legal_entity') }}"
                                       class="w-full bg-white border border-gray-300 rounded-lg p-3">
                            </div>
                        </div>
                        <div>
                            <p class="font-semibold mb-2 text-sm">{{ __('form.q.financials') }}</p>
                            <div class="flex gap-6">
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="audited_financials" value="yes" class="w-4 h-4 accent-orange-500">
                                    <span>{{ __('form.yes') }}</span>
                                </label>
                                <label class="flex items-center gap-2">
                                    <input type="radio" name="audited_financials" value="no" class="w-4 h-4 accent-orange-500">
                                    <span>{{ __('form.no') }}</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div x-show="hasForeignCompany === 'no'" x-cloak
                         class="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800 animate-fadeIn">
                        {{ __('form.note.noCompany') }}
                    </div>
                </div>

                {{-- Section 4: Notes --}}
                <div>
                    <h3 class="text-xl font-bold text-orange-600 mb-4 border-b pb-2">{{ __('form.sec4') }}</h3>
                    <textarea rows="4" name="notes" placeholder="{{ __('form.placeholder.notes') }}"
                              class="w-full bg-gray-50 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none transition">{{ old('notes') }}</textarea>
                </div>

                <div class="text-center pt-4">
                    <button type="submit"
                            class="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xl py-4 px-12 rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center gap-3 mx-auto">
                        <i data-lucide="send" class="w-5 h-5"></i>
                        {{ __('form.submit') }}
                    </button>
                    <p class="text-gray-500 text-sm mt-4">{{ __('form.footer') }}</p>
                </div>
            </form>
        @endif
    </div>
</section>
