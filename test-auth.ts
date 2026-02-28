import axios from 'axios';

async function testAuth() {
    try {
        const res = await axios.post('http://localhost:3000/api/auth/register', {
            firstName: 'Test',
            lastName: 'User',
            email: 'testauth123@example.com',
            phone: '1234567890',
            password: 'Password123!',
            gender: '',
            confirmPassword: 'Password123!'
        });
        console.log('Register success:', res.data);
    } catch (err: any) {
        console.error('Register failed:', err.response?.data);
    }
}

testAuth();
