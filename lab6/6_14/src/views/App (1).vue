<script setup>
import { ref, computed, onMounted } from 'vue'
import { useForm, useField } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/yup'
import * as yup from 'yup'

const schema = toTypedSchema(yup.object({
    email: yup.string().required().email(),
    password: yup.string().required()
        .min(8)
        .matches(/[0-9]/)
        .matches(/[a-z]/)
        .matches(/[A-Z]/)
        .matches(/[^a-zA-Z0-9]/),
    agree: yup.boolean().oneOf([true])
}))

const { meta, handleSubmit, validate } = useForm({
    validationSchema: schema,
    initialValues: { email: '', password: '', agree: false }
})

const { value: email, meta: emailMeta } = useField('email')
const { value: password, meta: passwordMeta } = useField('password')
const { value: agree } = useField('agree')

onMounted(() => validate())

const criteria = computed(() => {
    const p = password.value || ''
    return {
        length: p.length >= 8,
        digit: /[0-9]/.test(p),
        lower: /[a-z]/.test(p),
        upper: /[A-Z]/.test(p),
        special: /[^a-zA-Z0-9]/.test(p)
    }
})

const onSubmit = handleSubmit((values) => {
    alert(`Registered: ${values.email}`)
})
</script>

<template>
    <div class="page">
        <form class="card" @submit="onSubmit">
            <h1>Register</h1>

            <div class="field">
                <label>Email</label>
                <input
                    v-model="email"
                    type="email"
                    placeholder="email@example.com"
                    :class="{
                        valid: email && emailMeta.valid,
                        invalid: email && !emailMeta.valid
                    }"
                />
            </div>

            <div class="field">
                <label>Password</label>
                <input
                    v-model="password"
                    type="password"
                    placeholder="At least 8 characters"
                    :class="{
                        valid: password && passwordMeta.valid,
                        invalid: password && !passwordMeta.valid
                    }"
                />
                <ul class="criteria">
                    <li :class="criteria.length ? 'met' : 'unmet'">Длина не менее 8</li>
                    <li :class="criteria.digit ? 'met' : 'unmet'">Цифры</li>
                    <li :class="criteria.lower ? 'met' : 'unmet'">Буквы нижнего регистра</li>
                    <li :class="criteria.upper ? 'met' : 'unmet'">Буквы верхнего регистра</li>
                    <li :class="criteria.special ? 'met' : 'unmet'">Спецсимволы</li>
                </ul>
            </div>

            <label class="agree">
                <input v-model="agree" type="checkbox" />
                <span>I agree with license agreement</span>
            </label>

            <button type="submit" class="submit" :disabled="!meta.valid">Register</button>
        </form>
    </div>
</template>

<style scoped>
.page {
    min-height: 100vh;
    background: #f5f6f8;
    padding: 40px 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    box-sizing: border-box;
}
.card {
    max-width: 520px;
    margin: 0 auto;
    background: white;
    border-radius: 10px;
    padding: 35px 40px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
h1 {
    font-size: 26px;
    color: #4a4a4a;
    margin: 0 0 22px;
    font-weight: 500;
}
.field {
    margin-bottom: 18px;
}
.field label {
    display: block;
    font-size: 13px;
    color: #6b7280;
    margin-bottom: 6px;
}
.field input[type="email"],
.field input[type="password"] {
    width: 100%;
    padding: 10px 12px;
    border: 2px solid #d0d6dd;
    border-radius: 4px;
    font-size: 14px;
    outline: none;
    box-sizing: border-box;
    transition: border-color 0.15s;
}
.field input:focus {
    border-color: #3b82f6;
}
.field input.valid {
    border-color: #10b981;
}
.field input.invalid {
    border-color: #ef4444;
}
.criteria {
    list-style: none;
    padding: 0;
    margin: 10px 0 0;
    font-size: 13px;
}
.criteria li {
    padding: 3px 0;
}
.criteria li::before {
    content: "→ ";
    font-weight: bold;
}
.criteria li.met {
    color: #10b981;
}
.criteria li.unmet {
    color: #ef4444;
}
.agree {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 18px 0;
    font-size: 14px;
    color: #374151;
    cursor: pointer;
}
.agree input {
    cursor: pointer;
    width: 16px;
    height: 16px;
}
.submit {
    width: 100%;
    padding: 12px;
    border: none;
    background: #3b82f6;
    color: white;
    border-radius: 4px;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.15s;
}
.submit:disabled {
    background: #9ca3af;
    cursor: not-allowed;
}
.submit:not(:disabled):hover {
    background: #2563eb;
}
</style>
