<?php

use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/lang/{locale}', [HomeController::class, 'switchLanguage'])->name('lang.switch');
Route::post('/register', [HomeController::class, 'storeRegistration'])->name('register.store');
Route::get('/thank-you', [HomeController::class, 'thanks'])->name('registration.thanks');
Route::view('/privacy', 'privacy')->name('privacy.show');
