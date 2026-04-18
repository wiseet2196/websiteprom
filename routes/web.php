<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/lang/{locale}', [HomeController::class, 'switchLanguage'])->name('lang.switch');
Route::post('/register', [HomeController::class, 'storeRegistration'])->name('register.store');
