<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class UpdateCargoCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    protected function prepareForValidation(): void
    {
        $name = strip_tags((string) $this->input('category_name'));
        $name = preg_replace('/\s+/u', ' ', $name) ?? $name;
        $name = trim($name);

        $this->merge([
            'category_name' => Str::title($name),

            'daily_storage_rate' => $this->sanitizeNumber(
                $this->input('daily_storage_rate')
            ),
        ]);
    }

   private function sanitizeNumber(mixed $value): mixed
{
    if (! is_string($value)) {
        return $value;
    }

    $value = trim($value);

    // Remove commas only when they are valid thousands separators.
    if (preg_match('/^-?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/D', $value)) {
        $value = str_replace(',', '', $value);
    }

    return $value;
}

    public function rules(): array
    {
        $category = $this->route('cargo_category');

        return [
            'category_name' => [
                'required',
                'string',
                'max:255',
                Rule::unique('cargo_categories', 'category_name')
                    ->ignore($category),
            ],
            'daily_storage_rate' => [
                'required',
                'numeric',
                'min:0',
                'max:9999999999.99',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'category_name.required' =>
                'Please enter the cargo category name.',
            'category_name.string' =>
                'The category name must be valid text.',
            'category_name.max' =>
                'The category name cannot exceed 255 characters.',
            'category_name.unique' =>
                'This cargo category already exists.',

            'daily_storage_rate.required' =>
                'Please enter the daily storage rate.',
            'daily_storage_rate.numeric' =>
                'The daily storage rate must be a number.',
            'daily_storage_rate.min' =>
                'The daily storage rate cannot be negative.',
            'daily_storage_rate.max' =>
                'The daily storage rate exceeds the allowed limit.',
        ];
    }
}
