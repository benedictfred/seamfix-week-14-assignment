# Seamfix NextGen Assignment Week 14

A password-change endpoint that allows each user **3 changes per 4 hours**.

## Run

```bash
npm install
npm run start:dev
```

## Endpoint

`PATCH /auth/change-password`

```json
{
  "email": "tijanioluwagbengamiracle@gmail.com",
  "oldPassword": "123456",
  "newPassword": "newpass"
}
```

| Status | When                               |
| ------ | ---------------------------------- |
| 200    | Password changed                   |
| 400    | Invalid body or wrong old password |
| 404    | User not found                     |
| 429    | 3 changes made, wait 4 hours       |
