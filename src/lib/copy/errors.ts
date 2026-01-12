export const errorMessageByStatus = (status: number,) => {
  if (status === 404) {
    return `Can't find that page.`
  } else if (status === 403) {
    return `You don't have access to this.`
  } else if (status === 401) {
    return `You need to log in to access this.`
  } else if (status === 400) {
    return `Something's wrong with this request.`
  } else if (status === 422) {
    return `This link doesn't look right.`
  } else if (status === 500) {
    return `Oops, something went wrong.`
  } else {
    return `Oops, something is not right.`
  }
}
