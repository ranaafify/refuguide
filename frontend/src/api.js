const API_BASE = 'http://localhost:5000/api';

async function apiFetch(path, options = {}) {
    const res = await fetch(`${API_BASE}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options
    });
    let data;
    try {
        data = await res.json();
    } catch {
        throw new Error(`Backend not reachable or returned an unexpected response (status ${res.status}). Make sure the server is running.`);
    }
    if (!res.ok || data.Status === 'Error') {
        throw new Error(data.message || 'Something went wrong');
    }
    return data;
}

export async function loginUser(email, password) {
    return apiFetch('/user/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });
}

export async function registerUser({ email, password, first_name, last_name, phone_number, RoleType, address, profile_picture }) {
    return apiFetch('/user/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, first_name, last_name, phone_number, RoleType: RoleType || 'refugee', address, profile_picture })
    });
}

export async function createDonor({ user_id, donor_name, cardholder_name, card_number, exp_date, CVV, amount, cause }) {
    return apiFetch('/donor', {
        method: 'POST',
        body: JSON.stringify({ user_id, donor_name, cardholder_name, card_number, exp_date, CVV, amount, cause })
    });
}

export async function getUserDocuments(profileId) {
    return apiFetch(`/document/user?id=${profileId}`);
}

export async function uploadDocument(profileId, documentType, fileBase64) {
    return apiFetch('/document', {
        method: 'POST',
        body: JSON.stringify({ profile_id: profileId, document_type: documentType, file_path: fileBase64, Status: 'Pending' })
    });
}

export async function createBooking({ booking_date, purpose, user_id }) {
    return apiFetch('/booking', {
        method: 'POST',
        body: JSON.stringify({ booking_date, purpose, user_id, booking_status: 'Pending' })
    });
}

export async function getUserBookings(userId) {
    return apiFetch(`/booking/user?id=${userId}`);
}

export async function changePassword(userId, oldPassword, newPassword) {
    return apiFetch('/user/change-password', {
        method: 'PUT',
        body: JSON.stringify({ user_id: userId, old_password: oldPassword, new_password: newPassword })
    });
}

export async function adminGetAll(entity) {
    return apiFetch(`/${entity}`);
}
export async function adminCreate(entity, data) {
    return apiFetch(`/${entity}`, { method: 'POST', body: JSON.stringify(data) });
}
export async function adminUpdate(entity, id, data) {
    return apiFetch(`/${entity}/${id}`, { method: 'PUT', body: JSON.stringify(data) });
}
export async function adminDelete(entity, id) {
    return apiFetch(`/${entity}?id=${id}`, { method: 'DELETE' });
}

export async function createPayment({ booking_id, user_id, payment_method, card_type, cardholder_name, card_number, expiry_date, amount }) {
    return apiFetch('/payment', {
        method: 'POST',
        body: JSON.stringify({ booking_id, user_id, payment_method, card_type: card_type || null, cardholder_name: cardholder_name || null, card_number: card_number || null, expiry_date: expiry_date || null, amount, payment_status: 'Pending' })
    });
}

export async function submitStory({ name, nationality, story, user_id }) {
    return apiFetch('/story', {
        method: 'POST',
        body: JSON.stringify({
            user_name: name,
            user_story: story,
            nationality: nationality.toLowerCase(),
            user_id: user_id || null
        })
    });
}

export async function getAllStories() {
    return apiFetch('/story');
}

export async function sendContactMessage({ name, email, phone, service, message }) {
    return apiFetch('/support', {
        method: 'POST',
        body: JSON.stringify({
            subject: service ? `${service} — ${name}` : `Contact from ${name}`,
            description: `From: ${name} (${email})${phone ? ` | Phone: ${phone}` : ''}\n\n${message}`,
            status: 'pending'
        })
    });
}
