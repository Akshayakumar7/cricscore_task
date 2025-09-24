import axios from 'axios';

const getUsers = async () => {
    const res = await axios.get('https://dummyjson.com/test', {
        headers: {
            Authorization: 'Bearer your_jwt_token_here',
            'Content-Type': 'application/json',
        },
    });
    return res.data;
};


const loginUser = async () => {
    const res = await axios.post(
        'https://example.com/api/login',
        { username: 'test', password: '123456' }, // request body
        {
            headers: {
                Authorization: 'Bearer your_jwt_token_here',
                'Content-Type': 'application/json',
            },
        }
    );
    return res.data;
};


const updateUser = async () => {
    const res = await axios.put(
        'https://example.com/api/users/1',
        { name: 'Updated Name', email: 'updated@email.com' }, // request body
        {
            headers: {
                Authorization: 'Bearer your_jwt_token_here',
                'Content-Type': 'application/json',
            },
        }
    );
    return res.data;
};



const patchUser = async () => {
    const res = await axios.patch(
        'https://example.com/api/users/1',
        { email: 'patched@email.com' }, // only update partial fields
        {
            headers: {
                Authorization: 'Bearer your_jwt_token_here',
                'Content-Type': 'application/json',
            },
        }
    );
    return res.data;
};



const deleteUser = async () => {
    const res = await axios.delete('https://example.com/api/users/1', {
        headers: {
            Authorization: 'Bearer your_jwt_token_here',
            'Content-Type': 'application/json',
        },
    });
    return res.data;
    
};
////////////////////////////////////////////////////////////////////////////////


const getUsersFetch = async () => {
  const res = await fetch('https://example.com/api/users', {
    method: 'GET',
    headers: {
      Authorization: 'Bearer your_jwt_token_here',
      'Content-Type': 'application/json',
    },
  });
  return res.json();
};



const getUsersFecth = async () => {
  const res = await fetch('https://example.com/api/users', {
    method: 'GET',
    headers: {
      Authorization: 'Bearer your_jwt_token_here',
      'Content-Type': 'application/json',
    },
  });
  return res.json();
};

const updateUserFetch = async () => {
  const res = await fetch('https://example.com/api/users/1', {
    method: 'PUT',
    headers: {
      Authorization: 'Bearer your_jwt_token_here',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: 'Updated Name', email: 'updated@email.com' }),
  });
  return res.json();
};



const patchUserFetch = async () => {
  const res = await fetch('https://example.com/api/users/1', {
    method: 'PATCH',
    headers: {
      Authorization: 'Bearer your_jwt_token_here',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email: 'patched@email.com' }),
  });
  return res.json();
};


const deleteUserFetch = async () => {
  const res = await fetch('https://example.com/api/users/1', {
    method: 'DELETE',
    headers: {
      Authorization: 'Bearer your_jwt_token_here',
      'Content-Type': 'application/json',
    },
  });
  return res.json();
};
