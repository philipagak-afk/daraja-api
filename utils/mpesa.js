
export const getTimeStamp = () => {
    const date = new Date();

    const YYYY = date.getFullYear();
    const MM = string(date.getMonth() +1).padstart(2, "0");
    const DD = string(date.getDate() ).padstart(2, "0");
    const HH = string(date.getHours() ).padstart(2, "0");
    const mm = string(date.getMinutes() ).padstart(2, "0");
    const ss = string(date.getSeconds() ).padstart(2, "0");

    return `${YYYY}${MM}${DD}${HH}${mm}${ss}`;
};