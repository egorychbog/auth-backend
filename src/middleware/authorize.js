import AppError from "../utils/appError.js";

// разрешенные роли блин
const authorize = (...roles) => {
  return (req, res, next) => {
    // есть ли роль пользователя
    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("У вас нет прав для доступа к этому ресурсу", 403)
      );
    }
    next(); // если выше все четко, то идем дальше
  };
};

export default authorize;
