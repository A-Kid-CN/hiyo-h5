const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

async function request(url, options = {}) {
  const token = localStorage.getItem('token')

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}

export const authApi = {
  // 发送注册验证码
  sendCode(email) {
    return request('/api/send_code', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
  },

  // 注册
  register(data) {
    return request('/api/register', {
      method: 'POST',
      body: JSON.stringify({
        email: data.email,
        user: data.username,
        passwd: data.password,
        varifycode: data.code,
        avatar_url: data.avatarUrl || '',
      }),
    })
  },

  // 登录
  login(email, password) {
    return request('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, passwd: password }),
    })
  },

  // 忘记密码 - 发送验证码
  forgotPassword(email) {
    return request('/api/forgot_password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
  },

  // 重置密码
  resetPassword(email, code, newPassword) {
    return request('/api/reset_password', {
      method: 'POST',
      body: JSON.stringify({
        email,
        code,
        new_passwd: newPassword,
      }),
    })
  },

  // 修改密码
  changePassword(oldPassword, newPassword) {
    return request('/api/change_password', {
      method: 'POST',
      body: JSON.stringify({
        old_passwd: oldPassword,
        new_passwd: newPassword,
      }),
    })
  },
}

export const userApi = {
  getUsers(params = {}) {
    const query = new URLSearchParams()
    if (params.sex) query.append('sex', params.sex)
    if (params.limit) query.append('limit', params.limit)
    if (params.last_id) query.append('last_id', params.last_id)

    const queryString = query.toString()
    return request(`/api/users${queryString ? '?' + queryString : ''}`)
  },

  getUserDetail(id) {
    return request(`/api/users/${id}`)
  },

  getPremiumUsers(params = {}) {
    const query = new URLSearchParams()
    if (params.sex) query.append('sex', params.sex)
    if (params.limit) query.append('limit', params.limit)
    if (params.offset !== undefined) query.append('offset', params.offset)

    const queryString = query.toString()
    return request(`/api/premium/users${queryString ? '?' + queryString : ''}`)
  },
}

export default {
  auth: authApi,
  user: userApi,
}
