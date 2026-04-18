@extends('layouts.app')

@section('content')
    <x-sections.header />
    <main class="flex-grow">
        <x-sections.hero />
        <x-sections.why-us />
        <x-sections.services />
        <x-sections.timeline />
        <x-sections.faq />
        <x-sections.registration-form />
        <x-sections.extra-services />
    </main>
    <x-sections.footer />
@endsection
