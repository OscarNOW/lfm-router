import type { generalValidations, orHandlerCallback } from "./handler";
import type { canRouterCallNext, orRequest, matchRequest, simplifyRequirements, validationsToRequirements } from "./types";
import type { httpMethod } from "./response";
import { orNext } from "./handler";
import { OrHandler } from "./handler";
export type orGeneralRouterMatch = {
    type: 'router';
    router: OrRouter<'' | `/${string}`, readonly generalHandlerOrRouter[]>;
    matches: orGeneralRouterMatchReturn[];
};
export type orGeneralHandlerMatch = {
    type: 'handler';
    handler: OrHandler<'*' | httpMethod | readonly httpMethod[], `/${string}`, generalValidations<'*' | httpMethod | readonly httpMethod[], `/${string}`>, orHandlerCallback<httpMethod, `/${string}`, Record<string, any>, Record<string, any>, Record<string, any>, unknown>>;
};
export type orGeneralRouterMatchReturn = orGeneralHandlerMatch | orGeneralRouterMatch;
type routerMatchReturnInternal<pathPrefix extends '' | `/${string}`, handlers extends readonly any[], // can't be typed better here
    testMethod extends httpMethod, testPath extends `/${string}`> = handlers extends readonly [infer firstHandler, ...infer restHandlers] ? (firstHandler extends OrHandler<infer firstHandlerMethods, infer firstHandlerPath, infer firstHandlerValidations, infer firstHandlerCallback> ? (matchRequest<firstHandlerMethods, `${pathPrefix}${firstHandlerPath}`, testMethod, testPath> extends true ? ([
        {
            type: 'handler';
            handler: OrHandler<firstHandlerMethods, firstHandlerPath, firstHandlerValidations, firstHandlerCallback>;
        },
        ...routerMatchReturnInternal<pathPrefix, restHandlers, testMethod, testPath>
    ]) : (routerMatchReturnInternal<pathPrefix, restHandlers, testMethod, testPath>)) : (firstHandler extends OrRouter<infer firstHandlerPathPrefix, infer firstHandlerHandlers> ? (routerMatchReturnInternal<`${pathPrefix}${firstHandlerPathPrefix}`, firstHandlerHandlers, testMethod, testPath> extends readonly [...infer firstElements, infer lastElement] ? ([
        {
            type: 'router';
            router: OrRouter<firstHandlerPathPrefix, firstHandlerHandlers>;
            matches: [...firstElements, lastElement];
        },
        ...routerMatchReturnInternal<pathPrefix, restHandlers, testMethod, testPath>
    ]) : [...routerMatchReturnInternal<pathPrefix, restHandlers, testMethod, testPath>]) : never)) : [];
type routerMatchReturn<pathPrefix extends '' | `/${string}`, handlers extends readonly generalHandlerOrRouter[], testMethod extends httpMethod, testPath extends `/${string}`> = {
    type: 'router';
    router: OrRouter<pathPrefix, handlers>;
    matches: routerMatchReturnInternal<pathPrefix, handlers, testMethod, testPath>;
};
export type generalHandlerOrRouter = OrHandler<any, any, any, any> | OrRouter<any, any>;
export declare class OrRouter<const pathPrefix extends '' | `/${string}`, const handlers extends readonly generalHandlerOrRouter[]> {
    #private;
    pathPrefix: pathPrefix;
    handlers: handlers;
    constructor(pathPrefix: pathPrefix, handlers: handlers);
    match<const testMethod extends httpMethod, const testPath extends `/${string}`>(method: testMethod, path: testPath): routerMatchReturn<pathPrefix, handlers, testMethod, testPath>;
    execute<const testMethod extends httpMethod, const testPath extends `/${string}`>(req: orRequest<testMethod, testPath>): Promise<orRouterReturn<this, testMethod, testPath>>;
}
type routerReturnInternal<pathPrefix extends '' | `/${string}`, handlers extends readonly any[], // can't be typed better here
    testMethod extends httpMethod, testPath extends `/${string}`> = handlers extends readonly [infer firstHandler, ...infer restHandlers] ? (firstHandler extends OrHandler<infer firstHandlerMethods, infer firstHandlerPath, infer firstHandlerValidations, infer firstHandlerCallback> ? (matchRequest<firstHandlerMethods, `${pathPrefix}${firstHandlerPath}`, testMethod, testPath> extends true ? (Exclude<Awaited<ReturnType<firstHandlerCallback>>, typeof orNext> | (firstHandlerValidations extends {
        failResponse: (...args: any[]) => infer returnFailResponse;
    } ? (Awaited<returnFailResponse>) : never) | ((typeof orNext) extends Awaited<ReturnType<firstHandlerCallback>> ? (routerReturnInternal<pathPrefix, restHandlers, testMethod, testPath>) : never)) : routerReturnInternal<pathPrefix, restHandlers, testMethod, testPath>) : (firstHandler extends OrRouter<infer firstHandlerPathPrefix, infer firstHandlerHandlers> ? (routerReturnInternal<`${pathPrefix}${firstHandlerPathPrefix}`, firstHandlerHandlers, testMethod, testPath> | (canRouterCallNext<`${pathPrefix}${firstHandlerPathPrefix}`, firstHandlerHandlers, testMethod, testPath> extends true ? (routerReturnInternal<pathPrefix, restHandlers, testMethod, testPath>) : never)) : never)) : (never);
export type orRouterReturn<router extends OrRouter<'' | `/${string}`, readonly generalHandlerOrRouter[]>, testMethod extends httpMethod, testPath extends `/${string}`> = router extends OrRouter<infer pathPrefix, infer handlers> ? (routerReturnInternal<pathPrefix, handlers, testMethod, testPath> | (canRouterCallNext<pathPrefix, handlers, testMethod, testPath> extends true ? typeof orNext : never)) : never;
type routerRequirementsInternal<pathPrefix extends '' | `/${string}`, handlers extends readonly any[], // can't be typed better here
    testMethod extends httpMethod, testPath extends `/${string}`> = handlers extends readonly [infer firstHandler, ...infer restHandlers] ? (firstHandler extends OrHandler<infer firstHandlerMethods, infer firstHandlerPath, infer firstHandlerValidations, infer firstHandlerCallback> ? (matchRequest<firstHandlerMethods, `${pathPrefix}${firstHandlerPath}`, testMethod, testPath> extends true ? (validationsToRequirements<firstHandlerValidations> & ((typeof orNext) extends Awaited<ReturnType<firstHandlerCallback>> ? (routerRequirementsInternal<pathPrefix, restHandlers, testMethod, testPath>) : unknown)) : routerRequirementsInternal<pathPrefix, restHandlers, testMethod, testPath>) : (firstHandler extends OrRouter<infer firstHandlerPathPrefix, infer firstHandlerHandlers> ? (routerRequirementsInternal<`${pathPrefix}${firstHandlerPathPrefix}`, firstHandlerHandlers, testMethod, testPath> & (canRouterCallNext<`${pathPrefix}${firstHandlerPathPrefix}`, firstHandlerHandlers, testMethod, testPath> extends true ? (routerRequirementsInternal<pathPrefix, restHandlers, testMethod, testPath>) : unknown)) : never)) : ({
        body: {};
        query: {};
        files: {};
    });
export type orRouterRequirements<router extends OrRouter<'' | `/${string}`, readonly generalHandlerOrRouter[]>, testMethod extends httpMethod, testPath extends `/${string}`> = router extends OrRouter<infer pathPrefix, infer handlers> ? (simplifyRequirements<routerRequirementsInternal<pathPrefix, handlers, testMethod, testPath>>) : never;
export declare function orRouter<const pathPrefix extends '' | `/${string}`, const handlers extends readonly generalHandlerOrRouter[]>(pathPrefix: pathPrefix, handlers: handlers): OrRouter<pathPrefix, handlers>;
export { };
//# sourceMappingURL=router.d.ts.map