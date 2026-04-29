import bcrypt from 'bcrypt'

export const pathLog = (request, response, next) => {
    console.log(`${request.method}::${process.env.PROTOCOL}://${request.get('host')}${request.url}`);
    next()
}


export const generateOTP = () => {
    return Math.floor(Math.random() * 899999) + 100000
}

export const getCurrentTime = () => {
    return new Date()
}

let saltCount = 10

export const hashPassword = (password) => {
    let saltSync = bcrypt.genSaltSync(saltCount)
    return bcrypt.hashSync(password, saltSync)
}

export const comparePassword = (hashedPassword, password) => {
    return bcrypt.compareSync(password, hashedPassword)
}



export const paginateData = (page = 1, allData, paginatedData, limit = 20) => {
    let totalData = allData?.length
    let currentPage = page
    let totalPage = Math.ceil(totalData / limit)
    // console.log(currentPage,'current page');
    let returnRes = {
        count: totalData,
        hasPrevious: currentPage > 1,
        hasNext: currentPage < totalPage,
        pages: totalPage,
        data: paginatedData
    }
    return returnRes
}