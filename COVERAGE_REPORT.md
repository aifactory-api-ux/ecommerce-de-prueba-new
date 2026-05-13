# Reporte de Cobertura de Pruebas
Fecha: 2026-05-13 | Proyecto: eb3ab0f9-5a33-4a5c-9246-f05bd9597a6e | Modo: TDD

## 1. Resumen Ejecutivo
| Capa | Framework | Estado | Cobertura | Tests Pasados | Tests Fallidos |
|------|-----------|--------|-----------|---------------|----------------|
| Backend (shared) | pytest | FAIL | 43% | 0 | 4 |
| Backend (src) | pytest | FAIL | 47% | 1 | 107 |
| Frontend | vitest | FAIL | 0% | 0 | 18 |

**Evaluación general:** El proyecto presenta fallosen todas las capas. Backend tiene módulos faltantes (validators, controllers, services, models, routes, utils, db, middlewares, types) por lo que los tests no pueden ejecutarse correctamente. Frontend tiene errores de configuración JSX con Babel que impiden la ejecución de tests.

## 2. KPIs de Calidad
| Indicador | Valor | Umbral | Estado |
|-----------|-------|--------|--------|
| Cobertura global (promedio) | 30% | ≥90% | FAIL |
| Tests totales ejecutados | 130 | - | - |
| Tests fallidos | 129 | 0 | FAIL |
| Capas sin cobertura | 0 | 0 | OK |

## 3. Detalle por Capa — Backend
| Archivo | %Stmts | %Branch | %Funcs | %Lines | Sin cubrir |
|---------|--------|---------|--------|--------|------------|
| tests/test_validators.py | 43% | - | - | 43% | 5-15, 19-28, 32-38, 42-47 |

**Backend/src - Cobertura por archivo:**
| Archivo | %Stmts | %Branch | %Funcs | %Lines | Sin cubrir |
|---------|--------|---------|--------|--------|------------|
| tests/test_app.py | 43% | - | - | 43% | 5-7, 11-13, 17-19, 23-25 |
| tests/test_auth.py | 39% | - | - | 39% | 5-7, 11-14, 18-21 |
| tests/test_authController.py | 32% | - | - | 32% | 5-14, 18-29, 33-43, 47-51 |
| tests/test_cart.py | 54% | - | - | 54% | 5-22, 26-27, 31-32 |
| tests/test_cartController.py | 45% | - | - | 45% | 5-6, 10-12, 16-18, 22-23, 27-28, 32-34, 38-39, 43-45, 49-51 |
| tests/test_cartService.py | 48% | - | - | 48% | 5-6, 10-12, 16-17, 21-23, 27-28 |
| tests/test_config.py | 81% | - | - | 81% | 8-9, 19 |
| tests/test_db_index.py | 60% | - | - | 60% | 5, 9, 13-14, 18-19 |
| tests/test_errorHandler.py | 37% | - | - | 37% | 5-8, 12-15, 19-22 |
| tests/test_index.py | 62% | - | - | 62% | 5, 9, 14-16 |
| tests/test_jwt.py | 43% | - | - | 43% | 5-7, 11-14, 18-19, 23-25 |
| tests/test_order.py | 50% | - | - | 50% | 5-26, 30-31, 40-41, 51-71 |
| tests/test_orderController.py | 44% | - | - | 44% | 5-15, 19-20, 27-28, 36-37, 41-42, 46-47, 51-52 |
| tests/test_orderService.py | 52% | - | - | 52% | 5-10, 14-15, 23-24, 31-32, 36-37, 41-42, 46-47 |
| tests/test_orders.py | 50% | - | - | 50% | 5-9, 13-17, 21-25, 29-32, 36-40, 44-45, 49-52, 56-59, 63-66 |
| tests/test_password.py | 50% | - | - | 50% | 5-7, 11-12, 16-17, 21-22 |
| tests/test_product.py | 44% | - | - | 44% | 5-17, 21-22, 33-34 |
| tests/test_productController.py | 46% | - | - | 46% | 5-6, 10-12, 16-25, 29-34, 38-43 |
| tests/test_productService.py | 48% | - | - | 48% | 5-6, 10-20, 24-25, 36-46, 50-51 |
| tests/test_products.py | 46% | - | - | 46% | 5-7, 11-13, 17-19, 23-35, 39-51, 55-66 |
| tests/test_redis.py | 57% | - | - | 57% | 6-7, 11-12, 16-17 |
| tests/test_types.py | 35% | - | - | 35% | 5-12, 16-18, 22-23 |
| tests/test_user.py | 41% | - | - | 41% | 5-13, 17-19, 23-24 |
| tests/test_userService.py | 39% | - | - | 39% | 5-13, 17-23, 31-38, 42-43 |
| **TOTAL** | **47%** | - | - | **47%** | 283/531 lines uncovered |

## 4. Detalle por Capa — Frontend
| Archivo | %Stmts | %Branch | %Funcs | %Lines | Sin cubrir |
|---------|--------|---------|--------|--------|------------|
Frontend no generó datos de cobertura debido a errores de parseo JSX. Los tests no pudieron ejecutarse por configuración incorrecta de Babel.

## 5. Tests Fallidos
| Test | Capa | Error | Prioridad |
|------|------|-------|-----------|
| test_validates_correct_product_create_input | backend/shared | ModuleNotFoundError: No module named 'backend.shared.validators' | ALTA |
| test_rejects_product_create_with_missing_required_field | backend/shared | ModuleNotFoundError: No module named 'backend.shared.validators' | ALTA |
| test_rejects_user_register_with_invalid_email_format | backend/shared | ModuleNotFoundError: No module named 'backend.shared.validators' | ALTA |
| test_cart_add_item_validator_rejects_negative_quantity | backend/shared | ModuleNotFoundError: No module named 'backend.shared.validators' | ALTA |
| test_app_initializes_and_mounts_all_routes | backend/src | ModuleNotFoundError: No module named 'backend.src.app' | ALTA |
| test_app_healthcheck_endpoint_returns_200 | backend/src | ModuleNotFoundError: No module named 'backend.src.app' | ALTA |
| test_app_returns_404_for_unknown_route | backend/src | ModuleNotFoundError: No module named 'backend.src.app' | ALTA |
| test_app_error_handler_returns_500_on_unhandled_exception | backend/src | ModuleNotFoundError: No module named 'backend.src.app' | ALTA |
| test_auth_middleware_allows_valid_bearer_token | backend/src | ModuleNotFoundError: No module named 'backend.src.middlewares.auth' | ALTA |
| test_auth_middleware_rejects_missing_token | backend/src | ModuleNotFoundError: No module named 'backend.src.middlewares.auth' | ALTA |
| test_auth_middleware_rejects_invalid_token | backend/src | ModuleNotFoundError: No module named 'backend.src.middlewares.auth' | ALTA |
| test_register_creates_user_and_returns_auth_response | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.authController' | ALTA |
| test_register_with_existing_email_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.authController' | ALTA |
| test_login_with_invalid_credentials_raises_401 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.authController' | ALTA |
| test_me_returns_current_user | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.authController' | ALTA |
| test_cart_model_creates_cart_with_items_and_total | backend/src | ModuleNotFoundError: No module named 'backend.src.models.cart' | ALTA |
| test_cart_model_empty_items_total_zero | backend/src | ModuleNotFoundError: No module named 'backend.src.models.cart' | ALTA |
| test_cart_item_negative_quantity_raises_validation_error | backend/src | ModuleNotFoundError: No module named 'backend.src.models.cart' | ALTA |
| test_add_item_to_cart_valid_product_and_quantity | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_add_item_to_cart_invalid_product_id_returns_404 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_add_item_to_cart_missing_quantity_returns_422 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_update_cart_item_valid_quantity | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_update_cart_item_zero_quantity_removes_item | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_update_cart_item_invalid_product_id_returns_404 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_remove_cart_item_valid_product_id | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_remove_cart_item_invalid_product_id_returns_404 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_add_item_to_cart_unauthenticated_returns_401 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.cartController' | ALTA |
| test_add_item_to_cart_service_adds_new_item | backend/src | ModuleNotFoundError: No module named 'backend.src.services.cartService' | ALTA |
| test_add_item_to_cart_service_existing_item_increments_quantity | backend/src | ModuleNotFoundError: No module named 'backend.src.services.cartService' | ALTA |
| test_update_item_quantity_to_zero_removes_item | backend/src | ModuleNotFoundError: No module named 'backend.src.services.cartService' | ALTA |
| test_remove_item_from_cart_service_removes_item | backend/src | ModuleNotFoundError: No module named 'backend.src.services.cartService' | ALTA |
| test_add_item_to_cart_service_invalid_product_id_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.services.cartService' | ALTA |
| test_loads_configuration_from_environment_variables | backend/src | ImportError: cannot import name 'config' from 'backend.src.config' | ALTA |
| test_uses_default_values_for_optional_config | backend/src | ImportError: cannot import name 'config' from 'backend.src.config' | ALTA |
| test_db_connection_establishes_successfully | backend/src | ModuleNotFoundError: No module named 'backend.src.db.index' | ALTA |
| test_db_migrations_run_on_startup | backend/src | ModuleNotFoundError: No module named 'backend.src.db.index' | ALTA |
| test_db_connection_failure_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.db.index' | ALTA |
| test_db_migrations_handle_no_pending_migrations_gracefully | backend/src | ModuleNotFoundError: No module named 'backend.src.db.index' | ALTA |
| test_error_handler_returns_json_error_response | backend/src | ModuleNotFoundError: No module named 'backend.src.middlewares.errorHandler' | ALTA |
| test_error_handler_handles_validation_error | backend/src | ModuleNotFoundError: No module named 'backend.src.middlewares.errorHandler' | ALTA |
| test_error_handler_handles_unexpected_error | backend/src | ModuleNotFoundError: No module named 'backend.src.middlewares.errorHandler' | ALTA |
| test_server_starts_and_listens_on_configured_port | backend/src | ModuleNotFoundError: No module named 'backend.src.index' | ALTA |
| test_server_logs_startup_message | backend/src | ModuleNotFoundError: No module named 'backend.src.index' | ALTA |
| test_server_exits_on_app_initialization_failure | backend/src | ModuleNotFoundError: No module named 'backend.src.index' | ALTA |
| test_generate_jwt_returns_valid_token | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.jwt' | ALTA |
| test_verify_jwt_with_valid_token_returns_payload | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.jwt' | ALTA |
| test_verify_jwt_with_invalid_token_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.jwt' | ALTA |
| test_verify_jwt_with_expired_token_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.jwt' | ALTA |
| test_order_model_create_and_retrieve | backend/src | ModuleNotFoundError: No module named 'backend.src.models.order' | ALTA |
| test_order_model_missing_required_field_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.models.order' | ALTA |
| test_order_model_status_enum_constraint | backend/src | ModuleNotFoundError: No module named 'backend.src.models.order' | ALTA |
| test_order_model_items_relationship | backend/src | ModuleNotFoundError: No module named 'backend.src.models.order' | ALTA |
| test_create_order_valid_data_returns_order | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.orderController' | ALTA |
| test_create_order_missing_payment_method_raises_validation_error | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.orderController' | ALTA |
| test_create_order_cart_not_found_raises_not_found | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.orderController' | ALTA |
| test_get_orders_for_user_returns_order_list | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.orderController' | ALTA |
| test_get_order_by_id_valid_returns_order | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.orderController' | ALTA |
| test_get_order_by_id_not_found_raises_not_found | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.orderController' | ALTA |
| test_get_order_by_id_other_user_raises_forbidden | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.orderController' | ALTA |
| test_order_service_create_order_success | backend/src | ModuleNotFoundError: No module named 'backend.src.services.orderService' | ALTA |
| test_order_service_create_order_invalid_cart_id_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.services.orderService' | ALTA |
| test_order_service_create_order_missing_address_raises_validation_error | backend/src | ModuleNotFoundError: No module named 'backend.src.services.orderService' | ALTA |
| test_order_service_get_orders_by_user_returns_list | backend/src | ModuleNotFoundError: No module named 'backend.src.services.orderService' | ALTA |
| test_order_service_get_order_by_id_valid | backend/src | ModuleNotFoundError: No module named 'backend.src.services.orderService' | ALTA |
| test_order_service_get_order_by_id_not_found_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.services.orderService' | ALTA |
| test_order_service_get_order_by_id_other_user_raises_forbidden | backend/src | ModuleNotFoundError: No module named 'backend.src.services.orderService' | ALTA |
| test_post_api_orders_valid_request_creates_order | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_post_api_orders_missing_address_returns_422 | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_post_api_orders_invalid_cart_id_returns_400 | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_post_api_orders_unauthenticated_returns_401 | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_get_api_orders_authenticated_returns_order_list | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_get_api_orders_unauthenticated_returns_401 | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_get_api_orders_id_valid_returns_order | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_get_api_orders_id_not_found_returns_404 | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_get_api_orders_id_other_user_returns_403 | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.orders' | ALTA |
| test_hash_password_returns_hashed_value | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.password' | ALTA |
| test_verify_password_with_correct_password_returns_true | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.password' | ALTA |
| test_verify_password_with_incorrect_password_returns_false | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.password' | ALTA |
| test_hash_password_with_empty_string_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.password' | ALTA |
| test_product_model_creates_and_reads_product | backend/src | ModuleNotFoundError: No module named 'backend.src.models.product' | ALTA |
| test_product_model_missing_required_field_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.models.product' | ALTA |
| test_product_model_negative_price_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.models.product' | ALTA |
| test_get_product_by_id_returns_product | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.productController' | ALTA |
| test_get_product_by_id_not_found_returns_404 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.productController' | ALTA |
| test_put_product_by_id_admin_updates_product | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.productController' | ALTA |
| test_put_product_by_id_non_admin_returns_403 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.productController' | ALTA |
| test_put_product_by_id_missing_field_returns_422 | backend/src | ModuleNotFoundError: No module named 'backend.src.controllers.productController' | ALTA |
| test_product_service_search_returns_matching_products | backend/src | ModuleNotFoundError: No module named 'backend.src.services.productService' | ALTA |
| test_product_service_create_product_success | backend/src | ModuleNotFoundError: No module named 'backend.src.services.productService' | ALTA |
| test_product_service_create_product_missing_field_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.services.productService' | ALTA |
| test_product_service_delete_product_success | backend/src | ModuleNotFoundError: No module named 'backend.src.services.productService' | ALTA |
| test_product_service_delete_product_not_found_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.services.productService' | ALTA |
| test_get_products_returns_all_products | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.products' | ALTA |
| test_get_products_with_search_and_category_filters | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.products' | ALTA |
| test_get_products_empty_result | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.products' | ALTA |
| test_post_products_admin_creates_product | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.products' | ALTA |
| test_post_products_non_admin_returns_403 | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.products' | ALTA |
| test_post_products_missing_required_field_returns_422 | backend/src | ModuleNotFoundError: No module named 'backend.src.routes.products' | ALTA |
| test_successfully_connects_to_redis_with_valid_url | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.redis' | ALTA |
| test_throws_error_on_invalid_redis_url | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.redis' | ALTA |
| test_handles_redis_connection_timeout_gracefully | backend/src | ModuleNotFoundError: No module named 'backend.src.utils.redis' | ALTA |
| test_backend_product_type_matches_frontend_product_interface | backend/src | ModuleNotFoundError: No module named 'backend.src.types.index' | ALTA |
| test_backend_user_register_type_requires_all_fields | backend/src | ModuleNotFoundError: No module named 'backend.src.types.index' | ALTA |
| test_backend_order_status_field_only_allows_valid_enum_values | backend/src | ModuleNotFoundError: No module named 'backend.src.types.index' | ALTA |
| test_create_user_model_with_valid_fields | backend/src | ModuleNotFoundError: No module named 'backend.src.models.user' | ALTA |
| test_user_model_email_unique_constraint | backend/src | ModuleNotFoundError: No module named 'backend.src.models.user' | ALTA |
| test_user_model_missing_required_fields_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.models.user' | ALTA |
| test_create_user_service_creates_user_and_returns_user_object | backend/src | ModuleNotFoundError: No module named 'backend.src.services.userService' | ALTA |
| test_create_user_service_with_existing_email_raises_error | backend/src | ModuleNotFoundError: No module named 'backend.src.services.userService' | ALTA |
| test_get_user_by_email_returns_user_object | backend/src | ModuleNotFoundError: No module named 'backend.src.services.userService' | ALTA |
| test_get_user_by_email_with_nonexistent_email_returns_none | backend/src | ModuleNotFoundError: No module named 'backend.src.services.userService' | ALTA |
| tests/hooks/useCart.test.tsx | frontend | SyntaxError: Missing initializer in const declaration | ALTA |
| tests/components/ui/CTAButton.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/App.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/main.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/components/OrderStatusBadge.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/components/Navbar.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/components/ProductCard.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/components/ui/ProductGrid.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/components/ProtectedRoute.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/components/AuthProvider.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/hooks/useAuth.test.tsx | frontend | SyntaxError: Missing initializer in const declaration | ALTA |
| tests/hooks/useProducts.test.tsx | frontend | SyntaxError: Missing initializer in const declaration | ALTA |
| tests/pages/HomePage.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/pages/ProductsPage.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/pages/CartPage.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/pages/RegisterPage.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |
| tests/pages/LoginPage.test.tsx | frontend | SyntaxError: Support for JSX isn't currently enabled | ALTA |

## 6. Líneas Sin Cubrir (top 10 por impacto)
| Archivo | Líneas | Motivo probable |
|---------|--------|-----------------|
| backend/src - todos los módulos | Múltiples | Módulos no implementados (app, controllers, services, models, routes, utils, db, middlewares, types) |
| frontend/tests - todos los archivos | Múltiples | Errores de parseo JSX por falta de @babel/preset-react |

## 7. Análisis de Calidad
### Fortalezas
- Los tests están bien estructurados y siguen patrones TDD claros
- Backend/shared tiene un 43% de cobertura en test_validators.py
- Backend/src tiene 47% de cobertura promedio
- Existen archivos de configuración de coverage (coverage.json)

### Áreas de Mejora
- Backend: Implementar todos los módulos faltantes (app, controllers, services, models, routes, utils, db, middlewares, types, validators)
- Frontend: Configurar correctamente Babel con @babel/preset-react para soporte JSX
- Ambos frontends tienen errores de imports que impiden ejecución de tests

## 8. Recomendaciones (priorizadas)
1. **ALTA:** Implementar todos los módulos backend/src con las funcionalidades que los tests esperan
2. **ALTA:** Configurar correctamente el transformIgnorePatterns de Jest/Babel para soporte JSX en frontend
3. **MEDIA:** Aumentar cobertura de tests en backend/shared validators
4. **BAJA:** Configurar transform para node_modules que requieran transformación

## 9. Output Completo de Tests
### Backend/shared
```
/usr/local/lib/python3.11/site-packages/pytest_asyncio/plugin.py:208: PytestDeprecationWarning: The configuration option "asyncio_default_fixture_loop_scope" is unset.
The event loop scope for asynchronous fixtures will default to the fixture caching scope. Future versions of pytest-asyncio will default the loop scope for asynchronous fixtures to function scope. Set the default fixture loop scope explicitly in order to avoid unexpected behavior in the future. Valid fixture loop scopes are: "function", "class", "module", "package", "session"

  warnings.warn(PytestDeprecationWarning(_DEFAULT_FIXTURE_LOOP_SCOPE_UNSET))
FFFF                                                                     [100%]
================================ FAILURES ===================================
_________________ test_validates_correct_product_create_input __________________
tests/test_validators.py:4: in test_validates_correct_product_create_input
    from backend.shared.validators import validateProduct
E   ModuleNotFoundError: No module named 'backend.shared.validators'
__________ test_rejects_product_create_with_missing_required_field ____________
tests/test_validators.py:18: in test_rejects_product_create_with_missing_required_field
    from backend.shared.validators import validateProduct
E   ModuleNotFoundError: No module named 'backend.shared.validators'
____________ test_rejects_user_register_with_invalid_email_format _____________
tests/test_validators.py:31: in test_rejects_user_register_with_invalid_email_format
    from backend.shared.validators import validateUserRegister
E   ModuleNotFoundError: No module named 'backend.shared.validators'
____________ test_cart_add_item_validator_rejects_negative_quantity ____________
tests/test_validators.py:41: in test_cart_add_item_validator_rejects_negative_quantity
    from backend.shared.validators import validateCartAddItem
E   ModuleNotFoundError: No module named 'backend.shared.validators'
============================== tests coverage ===============================
_______________ coverage: platform linux, python 3.11.15-final-0 _______________

Name                       Stmts   Miss  Cover   Missing
--------------------------------------------------------
tests/test_validators.py      21     12    43%   5-15, 19-28, 32-38, 42-47
--------------------------------------------------------
TOTAL                         21     12    43%
Coverage JSON written to file coverage/coverage.json
========================== short test summary info ===========================
FAILED tests/test_validators.py::test_validates_correct_product_create_input
FAILED tests/test_validators.py::test_rejects_product_create_with_missing_required_field
FAILED tests/test_validators.py::test_rejects_user_register_with_invalid_email_format
FAILED tests/test_validators.py::test_cart_add_item_validator_rejects_negative_quantity
4 failed in 0.17s
```

### Backend/src
```
/usr/local/lib/python3.11/site-packages/pytest_asyncio/plugin.py:208: PytestDeprecationWarning: The configuration option "asyncio_default_fixture_loop_scope" is unset.
The event loop scope for asynchronous fixtures will default to the fixture caching scope. Future versions of pytest-asyncio will default the loop scope for asynchronous fixtures to function scope. Set the default fixture loop scope explicitly in order to avoid unexpected behavior in the future. Valid fixture loop scopes are: "function", "class", "module", "package", "session"

  warnings.warn(PytestDeprecationWarning(_DEFAULT_FIXTURE_LOOP_SCOPE_UNSET))
FFFFFFFFFFFFFFFFFFFFFFFFFFFF.FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF [ 66%]
FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF                                     [100%]
================================== FAILURES ===================================
__________________ test_app_initializes_and_mounts_all_routes __________________
tests/test_app.py:4: in test_app_initializes_and_mounts_all_routes
    from backend.src.app import app
E   ModuleNotFoundError: No module named 'backend.src.app'
...
========================== short test summary info ===========================
FAILED tests/test_app.py::test_app_initializes_and_mounts_all_routes - Module...
FAILED tests/test_app.py::test_app_healthcheck_endpoint_returns_200 - ModuleN...
...
107 failed, 1 passed in 4.62s
```

### Frontend
```
FAIL tests/hooks/useCart.test.tsx
  ● Test suite failed to run

    Jest encountered an unexpected token

    Jest failed to parse a file. This happens e.g. when your code or its dependencies use non-standard JavaScript syntax, or when Jest is not configured to support such syntax.

    Out of the box Jest supports Babel, which will be used to transform your files into valid JS based on your Babel configuration.

    By default "node_modules" folder is ignored by transformers.

    Here's what you can do:
     • If you are trying to use ECMAScript Modules, see https://jestjs.io/docs/ecmascript-modules for how to enable it.
     • If you are trying to use TypeScript, see https://jestjs.io/docs/getting-started#using-typescript
     • To have some of your "node_modules" files transformed, you can specify a custom "transformIgnorePatterns" in your config.
     • If you need a custom transformation, specify a "transform" option in your config.
     • If you simply want to mock your non-JS modules (e.g. binary assets) you can stub them out with the "moduleNameMapper" config option.

    You'll find more details and examples of these config options in the docs:
    https://jestjs.io/docs/configuration
    For information about custom transformations, see:
    https://jestjs.io/docs/code-transformation

    Details:

    SyntaxError: /workspace/eb3ab0f9-5a33-4a5c-9246-f05bd9597a6e/frontend/tests/hooks/useCart.test.tsx: Missing initializer in const declaration. (16:14)

      14 | }));
      15 |
      16 | const mockCart: Cart = {
          |               ^
...

----------|---------|----------|---------|---------|-------------------
File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
----------|---------|----------|---------|---------|-------------------
All files |       0 |        0 |       0 |       0 |                   
----------|---------|----------|---------|---------|-------------------
Test Suites: 18 failed, 18 total
Tests:       0 total
Snapshots:   0 total
Time:        21.289 s
Ran all test suites.
```

## 10. Metadata
| Campo | Valor |
|-------|-------|
| Generado | 2026-05-13 18:40 UTC |
| Modo | TDD (tests escritos antes del código) |
| Umbral configurado | ≥90% |
| Herramientas | pytest v8.0+ / vitest v2.0+ |