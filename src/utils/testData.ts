export const createUserPayload = {
  first_name: "Adi",
  last_name:"hidayat",
  job: "QA Engineer",
  email: "adi.hidayat20@gmail.com"
};

export const updateUserPayload = {
  first_name: "Adi updated",
  last_name:"hidayat updated",
  job: "Senior QA Engineer updated",
  email: "adi.updated@gmail.com"
};

export const invalidUserPayload = {
  first_name: 123,
  last_name: true,
  job: false,
  email: 999
};

export const nullUserPayload = {
  first_name: null,
  last_name: null,
  job: null,
  email: null
};